import { useEffect, useState } from 'react'

/**
 * Tracks whether an element is inside the viewport (Intersection Observer).
 * once = true  → flips to true the first time and stays true (reveal animations)
 * once = false → follows visibility in both directions (play/pause videos)
 */
export default function useInView(ref, { threshold = 0.15, rootMargin = '0px', once = true } = {}) {
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return undefined

    if (typeof IntersectionObserver === 'undefined') {
      setInView(true)
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          if (once) observer.disconnect()
        } else if (!once) {
          setInView(false)
        }
      },
      { threshold, rootMargin },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [ref, threshold, rootMargin, once])

  return inView
}
