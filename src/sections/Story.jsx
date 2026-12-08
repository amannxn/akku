import LazyVideo from '../components/LazyVideo.jsx'
import Reveal from '../components/Reveal.jsx'
import ScrollWords from '../components/ScrollWords.jsx'
import { media } from '../config/media.js'
import { story } from '../config/content.js'

export default function Story() {
  return (
    <section className="story" id="story" aria-labelledby="story-title">
      <div className="story__media">
        <LazyVideo
          className="bleed-video"
          src={media.story.src}
          poster={media.story.poster}
          position={media.story.position}
        />
        <div className="story__fade" aria-hidden="true" />
        <p className="story__caption">{media.story.caption}</p>
      </div>

      <div className="story__text">
        <div>
          <Reveal as="p" className="eyebrow">
            {story.eyebrow}
          </Reveal>
          <Reveal as="h2" id="story-title" className="display story__title" blur slow delay={120}>
            {story.title}
          </Reveal>
        </div>

        {story.paragraphs.map((p) => (
          <ScrollWords key={p} text={p} className="story__p" />
        ))}
        <ScrollWords text={story.final} className="story__p story__p--final" />
      </div>
    </section>
  )
}
