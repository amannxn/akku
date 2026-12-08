import { useEffect, useRef } from 'react'
import { CloseIcon } from './Icons.jsx'

/** Fullscreen viewer for a photo or a video (with sound and controls). */
export default function Lightbox({ item, onClose }) {
  const closeRef = useRef(null)
  const dialogRef = useRef(null)

  useEffect(() => {
    const previouslyFocused = document.activeElement
    const html = document.documentElement
    const previousOverflow = html.style.overflow
    html.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKey = (event) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }
      if (event.key !== 'Tab') return
      const focusables = dialogRef.current?.querySelectorAll('button, video[controls], [href]')
      if (!focusables || focusables.length === 0) return
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      html.style.overflow = previousOverflow
      if (previouslyFocused && previouslyFocused.focus) previouslyFocused.focus()
    }
  }, [onClose])

  return (
    <div
      ref={dialogRef}
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      <button ref={closeRef} type="button" className="lightbox__close" onClick={onClose} aria-label="Close fullscreen">
        <CloseIcon />
      </button>

      <figure className="lightbox__figure" onClick={(e) => e.stopPropagation()}>
        {item.type === 'video' ? (
          <video
            className="lightbox__media"
            src={item.full || item.src}
            poster={item.poster}
            controls
            autoPlay
            playsInline
            loop
          />
        ) : (
          <img className="lightbox__media" src={item.src} alt={item.alt || item.title} />
        )}
        <figcaption>
          {item.kicker && <span className="lightbox__kicker">{item.kicker}</span>}
          <span className="lightbox__title">{item.title}</span>
        </figcaption>
      </figure>
    </div>
  )
}
