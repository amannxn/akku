import { useCallback, useRef, useState } from 'react'
import LazyVideo from '../components/LazyVideo.jsx'
import Lightbox from '../components/Lightbox.jsx'
import Reveal from '../components/Reveal.jsx'
import { ArrowLeftIcon, ArrowRightIcon, ExpandIcon } from '../components/Icons.jsx'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion.js'
import { media } from '../config/media.js'
import { moments } from '../config/content.js'

/** One framed photo or clip, with a caption and a fullscreen button. */
function Frame({ item, number, onOpen, className = '', style }) {
  const ratio = `${item.width} / ${item.height}`

  return (
    <Reveal as="figure" blur slow className={`frame ${className}`} style={style}>
      <button
        type="button"
        className="frame__open"
        style={{ aspectRatio: ratio }}
        onClick={() => onOpen(item)}
        aria-label={`View fullscreen: ${item.title}`}
      >
        {item.type === 'video' ? (
          <LazyVideo className="frame__media" src={item.src} poster={item.poster} />
        ) : (
          <img
            className="frame__media"
            src={item.src}
            alt={item.alt}
            width={item.width}
            height={item.height}
            loading="lazy"
            decoding="async"
          />
        )}
        <span className="frame__expand" aria-hidden="true">
          <ExpandIcon />
        </span>
      </button>

      <figcaption className="frame__cap">
        <span className="frame__no">{String(number).padStart(2, '0')}</span>
        <span className="frame__text">
          <span className="frame__title">{item.title}</span>
          <span className="frame__kicker">{item.kicker}</span>
        </span>
      </figcaption>
    </Reveal>
  )
}

export default function Moments() {
  const [active, setActive] = useState(null)
  const stripRef = useRef(null)
  const reduced = usePrefersReducedMotion()
  const close = useCallback(() => setActive(null), [])

  const nudge = (dir) => {
    const el = stripRef.current
    if (!el) return
    el.scrollBy({ left: dir * Math.max(280, el.clientWidth * 0.7), behavior: reduced ? 'auto' : 'smooth' })
  }

  const { cinematic, duoLeft, duoRight, duo2Left, duo2Right, strip } = media.moments

  return (
    <section className="moments" id="moments" aria-labelledby="moments-title">
      <header className="moments__head">
        <Reveal as="p" className="eyebrow">
          {moments.eyebrow}
        </Reveal>
        <Reveal as="h2" id="moments-title" className="display" blur slow delay={120}>
          {moments.title}
        </Reveal>
        <Reveal as="p" className="moments__sub" delay={260}>
          {moments.sub}
        </Reveal>
      </header>

      {/* 1 — full-bleed cinematic footage */}
      <div className="m-wide">
        <Frame item={cinematic} number={1} onOpen={setActive} />
      </div>

      {/* 2 — two-column editorial composition: landscape clip + tall photograph */}
      <div className="m-duo">
        <Frame item={duoLeft} number={2} onOpen={setActive} className="m-duo__a" />
        <Frame item={duoRight} number={3} onOpen={setActive} className="m-duo__b" />
      </div>

      {/* 3 — second pair, mirrored: close-up clip + wide street clip */}
      <div className="m-duo m-duo--flip">
        <Frame item={duo2Left} number={4} onOpen={setActive} className="m-duo__a" />
        <Frame item={duo2Right} number={5} onOpen={setActive} className="m-duo__b" />
      </div>

      {/* 4 — horizontal film strip */}
      <div className="m-strip">
        <div className="m-strip__head">
          <Reveal as="h3" className="m-strip__title">
            {moments.stripTitle}
          </Reveal>
          <div className="m-strip__nav">
            <button type="button" className="round-btn" onClick={() => nudge(-1)} aria-label="Previous frames">
              <ArrowLeftIcon />
            </button>
            <button type="button" className="round-btn" onClick={() => nudge(1)} aria-label="Next frames">
              <ArrowRightIcon />
            </button>
          </div>
        </div>

        <ul className="strip" ref={stripRef} tabIndex={0} aria-label="Film strip of photographs — scroll sideways">
          {strip.map((item, i) => (
            <li className="strip__item" key={item.id}>
              <Frame
                item={item}
                number={i + 6}
                onOpen={setActive}
                style={{ '--rn': item.width / item.height }}
              />
            </li>
          ))}
        </ul>
      </div>

      {active && <Lightbox item={active} onClose={close} />}
    </section>
  )
}
