# YOU & ME — for Akansha

A cinematic, scroll-driven love story built with **React + Vite**. Your own footage is the foundation:
intro → hero → story → moments (clips, photos, film strip) → letter → little things → finale.

No backend, no analytics, no extra libraries (only `react` and `react-dom`).

---

## 1. Run it locally

You need [Node.js](https://nodejs.org) 18 or newer.

```bash
cd you-and-me
npm install
npm run dev        # opens http://localhost:5173
```

Production check:

```bash
npm run build      # creates /dist
npm run preview    # serves the built site
```

## 2. Where every file lives

```
public/
  videos/
    fair-together-loop.mp4   hero + finale background (silent, 6.5 s loop)
    fair-together.mp4        same clip WITH sound (plays in fullscreen)
    rickshaw-her.mp4         Moments → two-column pair
    hug-night.mp4            Moments → second pair
    street-walk.mp4          Moments → second pair
    dance-him.mp4            Story → split-screen panel
  images/
    photo-01 … photo-06.jpg  Moments (photo-02 = blue neon, the rest = film strip)
    poster-*.jpg             still frames shown before each video loads
  audio/
    music.mp3                optional local song (see Music)
src/
  config/media.js            ★ every filename + caption  (edit this to swap media)
  config/content.js          ★ every word on the site
  components/  sections/  styles/  hooks/
```

**To replace a video or photo:** put the new file in the matching `public/` folder, then change
the filename in `src/config/media.js`. Nothing else needs touching. For photos, also set the real
`width` / `height` so the layout keeps the correct proportions.

Original → web file mapping (your originals were compressed for fast loading):

| Original upload | Used as |
| --- | --- |
| `…386789BD-…FDF87FEA37.mov` (fair, 6.5 s) | `fair-together.mp4`, `fair-together-loop.mp4` |
| `…voriginal_2026-10-17…mov` (rickshaw) | `rickshaw-her.mp4` |
| `…voriginal_2026-10-22_022638…mov` (dancing) | `dance-him.mp4` |
| `…voriginal_2026-10-22_022417…mov` (hug, 17 s) | `hug-night.mp4` |
| `…45a66b75…mp4` (street walk) | `street-walk.mp4` |
| `…7c0859fd…mov` | skipped — identical to the fair clip you sent earlier |

## 3. Music

The song is `https://youtu.be/rr3ICkiwFNI`, played through a hidden YouTube player (no file download needed).
A small "Sound off / on" button appears top-right; sound only starts when she taps it, never automatically.

- Change song: edit `youtubeId` in `src/config/media.js` (the part after `youtu.be/`).
- Use a local file instead: set `youtubeId: ''` and put the song at `public/audio/music.mp3`.
- If the video's owner has disabled embedding, or the viewer is offline, the button simply stays hidden.
- YouTube may show an ad before some songs if the video is monetised; that's outside this site's control.

## 4. Deploy to GitHub Pages (exact steps)

> **Privacy note:** GitHub Pages on a free account requires a **public** repository, so anyone with
> the link can see the site and its videos. Don't share the link widely if that matters.

1. Create a new empty repository on github.com (e.g. `you-and-me`). Don't add a README there.
2. In this project folder run (replace `YOUR-USERNAME`):

   ```bash
   git init
   git add .
   git commit -m "YOU & ME"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/you-and-me.git
   git push -u origin main
   ```

3. On GitHub open **Settings → Pages**. Under **Build and deployment → Source** choose **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` runs automatically on every push to `main`.
   Watch it under the **Actions** tab (about a minute).
5. Your site is live at `https://YOUR-USERNAME.github.io/you-and-me/`.

Every later change: edit → `git add . && git commit -m "update" && git push`.

Asset paths are relative (`base: './'` in `vite.config.js`), so the repository name doesn't matter.

## 5. Notes

- **Fonts** (Cormorant Garamond + Manrope) load from Google Fonts; offline they fall back to Georgia / system sans.
- **Reduced motion:** with the OS setting enabled, reveals are instant, grain is static and videos show their poster instead of playing.
- **Videos** load only when near the screen, pause when scrolled away, and are muted + `playsInline` for iPhones.
- **Captions** in The Moments are written to be editable — change them in `src/config/media.js`.
