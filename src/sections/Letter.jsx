import Reveal from '../components/Reveal.jsx'
import { letter } from '../config/content.js'

export default function Letter() {
  return (
    <section className="letter" id="letter" aria-labelledby="letter-title">
      <div className="letter__inner">
        <Reveal as="p" className="eyebrow">
          {letter.eyebrow}
        </Reveal>
        <Reveal as="h2" id="letter-title" className="letter__title" blur slow delay={120}>
          {letter.title}
        </Reveal>

        <div className="letter__body">
          <Reveal as="p" blur slow className="letter__p letter__p--salutation">
            {letter.salutation}
          </Reveal>

          {letter.paragraphs.map((text) => (
            <Reveal as="p" key={text} blur slow y={16} className="letter__p">
              {text}
            </Reveal>
          ))}

          <Reveal as="p" blur slow className="letter__p letter__p--closing">
            {letter.closing}
          </Reveal>
        </div>

        <Reveal as="p" slow delay={200} className="letter__sign">
          {letter.sign}
        </Reveal>
      </div>
    </section>
  )
}
