import { useCallback, useEffect, useRef, useState } from 'react'

let apiPromise
/** Loads the YouTube IFrame API once. */
function loadYouTubeApi() {
  if (window.YT && window.YT.Player) return Promise.resolve(window.YT)
  if (!apiPromise) {
    apiPromise = new Promise((resolve, reject) => {
      const previous = window.onYouTubeIframeAPIReady
      window.onYouTubeIframeAPIReady = () => {
        if (previous) previous()
        resolve(window.YT)
      }
      const tag = document.createElement('script')
      tag.src = 'https://www.youtube.com/iframe_api'
      tag.async = true
      tag.onerror = () => {
        apiPromise = undefined
        reject(new Error('YouTube API failed to load'))
      }
      document.head.appendChild(tag)
    })
  }
  return apiPromise
}

/**
 * Minimal music toggle. Never autoplays — sound only starts after a tap.
 * Source is either a YouTube video (media.music.youtubeId, played through a hidden
 * embedded player) or a local file (media.music.src). If neither can load, the
 * button simply doesn't render.
 */
export default function MusicToggle({ youtubeId, src, volume = 0.6 }) {
  const engineRef = useRef(null)
  const fadeRef = useRef(0)
  const hostRef = useRef(null)
  const [available, setAvailable] = useState(false)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    let cancelled = false
    window.clearInterval(fadeRef.current)

    if (youtubeId) {
      let player
      loadYouTubeApi()
        .then((YT) => {
          if (cancelled || !hostRef.current) return
          const mount = document.createElement('div')
          hostRef.current.appendChild(mount)
          player = new YT.Player(mount, {
            width: '200',
            height: '200',
            videoId: youtubeId,
            host: 'https://www.youtube-nocookie.com',
            playerVars: { controls: 0, disablekb: 1, playsinline: 1, loop: 1, playlist: youtubeId, rel: 0, modestbranding: 1 },
            events: {
              onReady: () => {
                if (cancelled) return
                player.setVolume(0)
                engineRef.current = {
                  play: () => player.playVideo(),
                  pause: () => player.pauseVideo(),
                  getVolume: () => player.getVolume() / 100,
                  setVolume: (v) => player.setVolume(Math.round(v * 100)),
                }
                setAvailable(true)
              },
              onError: () => setAvailable(false), // e.g. embedding disabled for this video
            },
          })
        })
        .catch(() => setAvailable(false))

      return () => {
        cancelled = true
        window.clearInterval(fadeRef.current)
        try {
          player?.destroy()
        } catch {
          /* ignore */
        }
        engineRef.current = null
        setAvailable(false)
        setPlaying(false)
      }
    }

    if (!src) return undefined

    const audio = new Audio()
    audio.loop = true
    audio.preload = 'metadata'
    audio.volume = 0
    const onReady = () => setAvailable(true)
    const onError = () => setAvailable(false)
    audio.addEventListener('loadedmetadata', onReady)
    audio.addEventListener('error', onError)
    audio.src = src
    engineRef.current = {
      play: () => audio.play(),
      pause: () => audio.pause(),
      getVolume: () => audio.volume,
      setVolume: (v) => {
        audio.volume = Math.min(1, Math.max(0, v))
      },
    }

    return () => {
      cancelled = true
      window.clearInterval(fadeRef.current)
      audio.pause()
      audio.removeEventListener('loadedmetadata', onReady)
      audio.removeEventListener('error', onError)
      audio.removeAttribute('src')
      audio.load()
      engineRef.current = null
      setAvailable(false)
      setPlaying(false)
    }
  }, [youtubeId, src])

  const fadeTo = useCallback((target, done) => {
    const engine = engineRef.current
    if (!engine) return
    window.clearInterval(fadeRef.current)
    fadeRef.current = window.setInterval(() => {
      const current = engine.getVolume()
      const next = current + (target - current) * 0.18
      const value = Math.abs(target - next) < 0.02 ? target : next
      engine.setVolume(value)
      if (value === target) {
        window.clearInterval(fadeRef.current)
        if (done) done()
      }
    }, 50)
  }, [])

  const toggle = useCallback(() => {
    const engine = engineRef.current
    if (!engine) return
    if (playing) {
      setPlaying(false)
      fadeTo(0, () => engine.pause())
      return
    }
    // play() must run directly inside the tap so iOS/Safari allow sound.
    const attempt = engine.play()
    setPlaying(true)
    fadeTo(volume)
    if (attempt && typeof attempt.catch === 'function') attempt.catch(() => setPlaying(false))
  }, [playing, volume, fadeTo])

  return (
    <>
      {/* Hidden (but not display:none, which would stop iOS playback) player host */}
      <div ref={hostRef} className="yt-host" aria-hidden="true" />
      {available && (
        <button
          type="button"
          className={`music ${playing ? 'is-playing' : ''}`}
          onClick={toggle}
          aria-pressed={playing}
          aria-label={playing ? 'Pause music' : 'Play music'}
        >
          <span className="music__bars" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="music__label">{playing ? 'Sound on' : 'Sound off'}</span>
        </button>
      )}
    </>
  )
}
