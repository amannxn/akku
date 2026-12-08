import { useEffect, useRef } from 'react'
import useInView from '../hooks/useInView.js'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion.js'

/**
 * A muted, looping, inline video that:
 *  - only starts downloading when it is near the viewport (unless `eager`)
 *  - plays while visible and pauses when scrolled away (saves battery and data)
 *  - never autoplays for people who prefer reduced motion (the poster is shown instead)
 *  - keeps its natural aspect ratio (object-fit: cover inside a ratio-matched box)
 */
export default function LazyVideo({
  src,
  poster,
  className = '',
  rate = 1,
  eager = false,
  active = true,
  position = '50% 50%',
  label,
}) {
  const ref = useRef(null)
  const reduced = usePrefersReducedMotion()
  const near = useInView(ref, { rootMargin: '400px 0px', once: true })
  const visible = useInView(ref, { threshold: 0.2, once: false })
  const load = eager || near

  // Playback rate is reset by the browser when a new source loads, so set both.
  const applyRate = () => {
    const v = ref.current
    if (!v) return
    v.defaultPlaybackRate = rate
    v.playbackRate = rate
  }

  useEffect(() => {
    const v = ref.current
    if (!v || !load) return
    applyRate()
    if (reduced || !active || !visible) {
      v.pause()
      return
    }
    const attempt = v.play()
    if (attempt && typeof attempt.catch === 'function') attempt.catch(() => {})
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [load, visible, active, reduced, rate])

  return (
    <video
      ref={ref}
      className={className}
      src={load ? src : undefined}
      poster={poster}
      muted
      loop
      playsInline
      disablePictureInPicture
      preload={load ? 'auto' : 'none'}
      onLoadedMetadata={applyRate}
      style={{ objectPosition: position }}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      tabIndex={-1}
    />
  )
}
