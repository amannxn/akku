// ─────────────────────────────────────────────────────────────────────────────
//  CENTRAL MEDIA CONFIG
//  Every video, photo and audio file the site uses is listed here.
//  To swap a clip: drop the new file into /public/videos (or /images, /audio)
//  and change the filename below. Nothing else in the code needs to change.
// ─────────────────────────────────────────────────────────────────────────────

const base = import.meta.env.BASE_URL || './'

/** Builds a URL for a file inside /public that works on GitHub Pages sub-paths. */
export const asset = (path) =>
  `${base.endsWith('/') ? base : `${base}/`}${String(path).replace(/^\/+/, '')}`

const video = (name) => asset(`videos/${name}`)
const image = (name) => asset(`images/${name}`)

export const media = {
  // Section 3 — full-screen hero background (muted, looping, no audio track needed)
  hero: {
    src: video('fair-together-loop.mp4'),
    poster: image('poster-fair-together.jpg'),
    rate: 0.9, // 1 = normal speed
    position: '50% 38%', // which part of the frame stays visible when cropped on phones
  },

  // Section 4 — split-screen story panel (vertical footage)
  story: {
    src: video('dance-him.mp4'),
    poster: image('poster-dance-him.jpg'),
    caption: 'Delhi — the plan',
    position: '50% 30%',
  },

  // Section 5 — The Moments
  moments: {
    // Full-bleed cinematic clip (16:9). `full` is the version with sound used in fullscreen.
    cinematic: {
      id: 'fair',
      type: 'video',
      src: video('fair-together-loop.mp4'),
      full: video('fair-together.mp4'),
      poster: image('poster-fair-together.jpg'),
      width: 1280,
      height: 720,
      title: 'Lights, noise — and still only you',
      kicker: 'The night everything glowed',
    },
    // Two-column editorial pair
    duoLeft: {
      id: 'rickshaw',
      type: 'video',
      src: video('rickshaw-her.mp4'),
      full: video('rickshaw-her.mp4'),
      poster: image('poster-rickshaw-her.jpg'),
      width: 1080,
      height: 864,
      title: 'Akansha, somewhere between here and there',
      kicker: 'Mid-ride, mid-sentence',
    },
    duoRight: {
      id: 'neon',
      type: 'image',
      src: image('photo-02.jpg'),
      width: 900,
      height: 1600,
      alt: 'The two of us holding each other in a quiet room lit by blue light.',
      title: 'Held',
      kicker: 'Blue light, quiet room, nowhere else to be',
    },
    // Second editorial pair (flipped): intimate 5:4 clip + wide street clip
    duo2Left: {
      id: 'hug',
      type: 'video',
      src: video('hug-night.mp4'),
      full: video('hug-night.mp4'),
      poster: image('poster-hug-night.jpg'),
      width: 1080,
      height: 864,
      title: 'Held a little tighter',
      kicker: 'Night air, nowhere to be',
    },
    duo2Right: {
      id: 'street',
      type: 'video',
      src: video('street-walk.mp4'),
      full: video('street-walk.mp4'),
      poster: image('poster-street-walk.jpg'),
      width: 1280,
      height: 720,
      title: 'Walking home, arm in arm',
      kicker: 'Our streets, our pace',
    },
    // Horizontal film-strip (add as many as you like — each needs width/height)
    strip: [
      {
        id: 'frame-1',
        type: 'image',
        src: image('photo-01.jpg'),
        width: 1200,
        height: 2134,
        alt: 'Both of us grinning at night, making a little pointing sign with our hands.',
        title: 'Small signs, big grins',
        kicker: 'Us, being unserious',
      },
      {
        id: 'frame-2',
        type: 'image',
        src: image('photo-03.jpg'),
        width: 1600,
        height: 900,
        alt: 'A kiss on the forehead, with a bouquet of pink carnations.',
        title: 'Flowers, and a quiet kiss',
        kicker: 'Carnations',
      },
      {
        id: 'frame-3',
        type: 'image',
        src: image('photo-04.jpg'),
        width: 1200,
        height: 900,
        alt: 'The two of us smiling in front of an arch of white flowers and fairy lights.',
        title: 'Under the white flowers',
        kicker: 'Fairy lights',
      },
      {
        id: 'frame-4',
        type: 'image',
        src: image('photo-05.jpg'),
        width: 1200,
        height: 1600,
        alt: 'Akansha laughing, hand in her hair, while I look down smiling, in golden light.',
        title: 'The laugh I would cross a city for',
        kicker: 'Golden hour',
      },
      {
        id: 'frame-5',
        type: 'image',
        src: image('photo-06.jpg'),
        width: 1200,
        height: 1600,
        alt: 'Akansha smiling and glancing at me against warm stone walls.',
        title: 'Caught looking',
        kicker: 'Always',
      },
    ],
  },

  // Section 8 — final cinematic background
  finale: {
    src: video('fair-together-loop.mp4'),
    poster: image('poster-fair-together.jpg'),
    rate: 0.5, // slow-motion for the last scene
    position: '50% 38%',
  },

  // Section 9 — music, played through a hidden YouTube player after a tap.
  // Paste the id from the link: youtu.be/<ID>. To use a local file instead,
  // set youtubeId to '' and put the song at /public/audio/music.mp3.
  music: {
    youtubeId: 'rr3ICkiwFNI',
    src: asset('audio/music.mp3'),
    volume: 0.6,
  },
}
