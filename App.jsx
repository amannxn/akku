import { useCallback, useEffect, useState } from 'react'
import Grain from './components/Grain.jsx'
import MusicToggle from './components/MusicToggle.jsx'
import Intro from './sections/Intro.jsx'
import Hero from './sections/Hero.jsx'
import Story from './sections/Story.jsx'
import Moments from './sections/Moments.jsx'
import Letter from './sections/Letter.jsx'
import LittleThings from './sections/LittleThings.jsx'
import Finale from './sections/Finale.jsx'
import { media } from './config/media.js'

export default function App() {
  const [entered, setEntered] = useState(false)
  const [run, setRun] = useState(0) // bumps on replay so every section starts fresh

  // While the opening screen is up, the page can't scroll.
  useEffect(() => {
    const html = document.documentElement
    html.classList.toggle('is-locked', !entered)
    return () => html.classList.remove('is-locked')
  }, [entered])

  const enter = useCallback(() => setEntered(true), [])

  const replay = useCallback(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    setEntered(false)
    setRun((n) => n + 1)
  }, [])

  return (
    <>
      <Grain />

      <header className={`bar ${entered ? 'is-on' : ''}`}>
        <a className="mark" href="#top" aria-label="YOU & ME — back to the top">
          You<i>&amp;</i>Me
        </a>
        <MusicToggle youtubeId={media.music.youtubeId} src={media.music.src} volume={media.music.volume} />
      </header>

      <Intro key={`intro-${run}`} onEnter={enter} />

      <main id="top" key={`main-${run}`}>
        <Hero active={entered} />
        <Story />
        <Moments />
        <Letter />
        <LittleThings />
        <Finale onReplay={replay} />
      </main>
    </>
  )
}
