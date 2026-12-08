import { useEffect, useRef, useState } from 'react'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion.js'
import { intro } from '../config/content.js'

// Milliseconds from mount at which each phase begins.
//  1 → first line   2 → second line   3 → both fade away
//  4 → "I found you."   5 → the name   6 → the button
const TIMES = [700, 3300, 7200, 8600, 10800, 13200]

export default function Intro({ onEnter }) {
  const reduced = usePrefersReducedMotion()
  const [phase, setPhase] = useState(0)
  const [leaving, setLeaving] = useState(false)
  const [gone, setGone] = useState(false)
  const buttonRef = useRef(null)

  useEffect(() => {
    if (reduced) {
      setPhase(6)
      return undefined
    }
    const ids = TIMES.map((t, i) => window.setTimeout(() => setPhase((p) => Math.max(p, i + 1)), t))
    return () => ids.forEach((id) => window.clearTimeout(id))
  }, [reduced])

  useEffect(() => {
    if (phase === 6) buttonRef.current?.focus({ preventScroll: true })
  }, [phase])

  const enter = () => {
    if (leaving) return
    setLeaving(true)
    onEnter()
    window.setTimeout(() => setGone(true), 2200)
  }

  if (gone) return null

  const aOff = phase >= 3

  return (
    <div className={`intro ${leaving ? 'is-leaving' : ''}`} role="region" aria-label="Opening">
      <div className="intro__stage">
        <div className={`intro__block ${aOff ? 'is-off' : ''}`}>
          <p className={`intro__line ${phase >= 1 ? 'is-on' : ''}`}>{intro.lineA1}</p>
          <p className={`intro__line ${phase >= 2 ? 'is-on' : ''}`}>{intro.lineA2}</p>
        </div>

        <div className="intro__block intro__block--b">
          <p className={`intro__found ${phase >= 4 ? 'is-on' : ''}`}>{intro.found}</p>
          <p className={`intro__name ${phase >= 5 ? 'is-on' : ''}`}>{intro.name}</p>
          <button
            ref={buttonRef}
            type="button"
            className={`intro__enter ${phase >= 6 ? 'is-on' : ''}`}
            onClick={enter}
            tabIndex={phase >= 6 ? 0 : -1}
          >
            {intro.cta}
          </button>
        </div>
      </div>

      {phase >= 1 && phase < 6 && (
        <button type="button" className="intro__skip" onClick={() => setPhase(6)}>
          Skip
        </button>
      )}
    </div>
  )
}
