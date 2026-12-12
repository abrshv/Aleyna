# ALEYNA video visibility fix

This fixes a visibility issue in the earlier patch: the earlier video CSS kept
`opacity: 0` until `HomeMotion` set a readiness attribute. If `HomeMotion` was
not mounted, the video stayed invisible even when the MP4 existed.

## 1. Put the MP4 in the exact public path

Place the video at:

`public/videos/aleyna-hero.mp4`

The filename and capitalization must match exactly. If your file has another
name, either rename it to `aleyna-hero.mp4` or pass its public URL as
`desktopSrc`.

A public file is served from the site root. After deployment, test this URL:

`https://YOUR-DOMAIN/videos/aleyna-hero.mp4`

For the current site, test:

`https://aleyna3.netlify.app/videos/aleyna-hero.mp4`

The browser should play the file or show its video content. A 404 means the
file is not in `public/videos/` at deploy time or the filename is different.

## 2. Replace the old component files

Copy these two files into the matching project paths, replacing the old files:

- `src/components/home/HeroVideoLayer.tsx`
- `src/components/home/hero-video-layer.module.css`

This fixed component controls its own playback and visibility. It no longer
requires `HomeMotion` merely to reveal the video.

## 3. Add the component inside the existing hero

In the existing Hero component, import:

```tsx
import { HeroVideoLayer } from "@/components/home/HeroVideoLayer";
```

Inside the hero's positioned media/background wrapper, place it behind the
existing text and buttons:

```tsx
<div className="relative isolate overflow-hidden">
  {/* Keep your existing hero image/poster here. */}
  <HeroVideoLayer posterSrc="/images/your-existing-hero-image.webp" />

  {/* Keep all existing ALEYNA hero text, buttons, and layout unchanged. */}
  <div className="relative z-10">
    {/* Existing hero content */}
  </div>
</div>
```

Replace `/images/your-existing-hero-image.webp` with the actual public URL of
your current hero image. Do not change the red navigation, logo, or TIMELESS
LIVING headline. If your hero uses a different wrapper structure, add the
component to the existing background/media wrapper rather than copying this
example literally.

The hero wrapper must establish a positioning context (`position: relative`).
The foreground content must appear above the video (`position: relative` and a
higher `z-index`).

## 4. Deploy and test

From the project root:

```bash
npm install gsap @gsap/react
npm run build
```

Commit and push the code and the MP4, then wait for the Netlify deployment to
finish. Test the MP4 URL directly before testing the homepage.

## If it still does not appear

Open the homepage, press F12, and inspect **Console** and **Network**. Look for
`/videos/aleyna-hero.mp4` and report the HTTP status (200 or 404) and any media
error. Also confirm that `<HeroVideoLayer />` is actually rendered inside the
hero component. Merely uploading the MP4 to GitHub does not insert it into the
homepage; the React component must reference it.

This patch has not been tested against the full ALEYNA repository because the
complete source checkout was not available in this session.
