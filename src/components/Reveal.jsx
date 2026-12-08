import { useRef } from 'react'
import useInView from '../hooks/useInView.js'

/**
 * Fades (and optionally un-blurs) its content in the first time it scrolls into view.
 * Reduced-motion users get the final state immediately (handled in CSS).
 */
export default function Reveal({
  as: Tag = 'div',
  delay = 0,
  y = 22,
  blur = false,
  slow = false,
  threshold = 0.15,
  className = '',
  style,
  children,
  ...rest
}) {
  const ref = useRef(null)
  const seen = useInView(ref, { threshold, rootMargin: '0px 0px -6% 0px', once: true })

  const classes = ['reveal', blur && 'reveal--blur', slow && 'reveal--slow', seen && 'is-in', className]
    .filter(Boolean)
    .join(' ')

  return (
    <Tag ref={ref} className={classes} style={{ '--d': `${delay}ms`, '--y': `${y}px`, ...style }} {...rest}>
      {children}
    </Tag>
  )
}
