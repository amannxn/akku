import Reveal from '../components/Reveal.jsx'
import { things } from '../config/content.js'

const ROMAN = ['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii', 'ix', 'x']

/** Turns "Your *smile.*" into ["Your ", <em>smile.</em>] */
function renderEmphasis(text) {
  return text.split('*').map((part, i) => (i % 2 === 1 ? <em key={i}>{part}</em> : part))
}

export default function LittleThings() {
  return (
    <section className="things" id="things" aria-labelledby="things-title">
      <header className="things__head">
        <Reveal as="p" className="eyebrow">
          {things.eyebrow}
        </Reveal>
        <Reveal as="h2" id="things-title" className="display" blur slow delay={120}>
          {things.title}
        </Reveal>
      </header>

      <ul className="things__list">
        {things.items.map((item, i) => (
          <Reveal
            as="li"
            key={item.text}
            blur
            slow
            threshold={0.3}
            className={`thing thing--${item.align} thing--${item.size}`}
            tabIndex={0}
          >
            <span className="thing__no" aria-hidden="true">
              {ROMAN[i]}.
            </span>
            <p className="thing__txt">{renderEmphasis(item.text)}</p>
            <span className="thing__rule" aria-hidden="true" />
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
