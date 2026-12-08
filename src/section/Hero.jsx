import LazyVideo from '../components/LazyVideo.jsx'
import { media } from '../config/media.js'
import { hero } from '../config/content.js'

export default function Hero({ active }) {
  return (
    <section className={`hero ${active ? 'is-on' : ''}`} aria-labelledby="hero-title">
      <LazyVideo
        eager
        active={active}
        className="bleed-video"
        src={media.hero.src}
        poster={media.hero.poster}
        rate={media.hero.rate}
        position={media.hero.position}
      />
      <div className="hero__shade" aria-hidden="true" />

      <div className="hero__copy">
        <p className="eyebrow hero__eyebrow">{hero.eyebrow}</p>
        <h1 id="hero-title" className="hero__title">
          <span className="hero__line hero__line--1">{hero.line1}</span>
          <span className="hero__line hero__line--2">{hero.line2}</span>
        </h1>
      </div>

      <a className="cue" href="#story" aria-label="Scroll down to the story">
        <span className="cue__label">Scroll</span>
        <span className="cue__line" aria-hidden="true" />
      </a>
    </section>
  )
}
