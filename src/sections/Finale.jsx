import LazyVideo from '../components/LazyVideo.jsx'
import Reveal from '../components/Reveal.jsx'
import { ReplayIcon } from '../components/Icons.jsx'
import { media } from '../config/media.js'
import { finale } from '../config/content.js'

export default function Finale({ onReplay }) {
  return (
    <section className="finale" id="finale" aria-labelledby="finale-title">
      <LazyVideo
        className="bleed-video"
        src={media.finale.src}
        poster={media.finale.poster}
        rate={media.finale.rate}
        position={media.finale.position}
      />
      <div className="finale__shade" aria-hidden="true" />

      <div className="finale__copy">
        <Reveal as="p" blur slow className="finale__l1">
          {finale.line1}
        </Reveal>
        <Reveal as="h2" id="finale-title" blur slow delay={900} className="finale__l2">
          {finale.line2}
        </Reveal>
        <Reveal as="p" slow delay={1800} className="finale__name">
          {finale.name}
        </Reveal>
        <Reveal as="p" blur slow delay={2600} className="finale__thanks">
          {finale.thanks}
        </Reveal>
        <Reveal as="div" slow delay={3400}>
          <button type="button" className="replay" onClick={onReplay}>
            <ReplayIcon />
            <span>{finale.replay}</span>
          </button>
        </Reveal>
      </div>

      <p className="finale__foot">
        You <i>&amp;</i> Me
      </p>
    </section>
  )
}
