import { useEffect, useMemo, useRef } from 'react'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion.js'

const clamp = (n, min = 0, max = 1) => Math.min(max, Math.max(min, n))

/**
 * A paragraph whose words light up one by one as you scroll through it.
 * Opacity is written straight to the DOM inside requestAnimationFrame
 * so scrolling never triggers a React re-render.
 */
export default function ScrollWords({ text, as: Tag = 'p', className = '' }) {
  const ref = useRef(null)
  const reduced = usePrefersReducedMotion()
  const words = useMemo(() => text.split(/\s+/).filter(Boolean), [text])

  useEffect(() => {
    const root = ref.current
    if (!root) return undefined

    const spans = Array.from(root.querySelectorAll('[data-w]'))

    if (reduced) {
      spans.forEach((s) => {
        s.style.opacity = '1'
      })
      return undefined
    }

    let frame = 0

    const update = () => {
      frame = 0
      const rect = root.getBoundingClientRect()
      const vh = window.innerHeight || 1
      const start = vh * 0.92
      const span = vh * 0.5 + rect.height * 0.5
      const progress = clamp((start - rect.top) / span)
      const n = spans.length

      spans.forEach((s, i) => {
        const threshold = (i / n) * 0.8
        s.style.opacity = (0.14 + 0.86 * clamp((progress - threshold) / 0.2)).toFixed(3)
      })
    }

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)

    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [reduced, words])

  return (
    <Tag ref={ref} className={`sw ${className}`}>
      {words.map((word, i) => (
        <span key={`${word}-${i}`} data-w className="sw__w">
          {word}
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  )
}
