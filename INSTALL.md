# ALEYNA brand-safe animation patch

## Brand elements that must remain unchanged

This patch is intentionally designed around the two references supplied by the
site owner. Do **not** redesign or animate either of these:

1. The red ALEYNA navigation/header: keep its exact red background, diamond
   logo, ALEYNA wordmark, Turkish Furniture sub-label, menu labels, icons,
   language selector, typography, dimensions, spacing, and placement.
2. The `TIMELESS LIVING` brand headline: keep its exact wording, burgundy
   color, serif typeface, line breaks, size, spacing, position, and appearance.

The patch contains no header styles, no header class changes, no mobile-menu
animation, and no `h1` animation. Do not replace the existing `Header`,
`Navigation`, `Hero`, logo, or brand headline files with files from another
patch. Do not put `[data-brand-lock]` elements into animation selectors.

## What this patch animates

- Optional cinematic background video, layered behind existing hero content.
- Slow video scale and subtle background parallax.
- Scroll-triggered reveals for non-brand section headings, cards, and imagery.
- Subtle image zoom and existing section-link micro-interactions.
- Footer content reveal.
- Thin page scroll-progress indicator.
- Reduced-motion handling and video pause/resume based on visibility.

## Apply

1. Back up or commit your current ALEYNA project.
2. Copy the `src/components/motion/` and `src/components/home/HeroVideoLayer.tsx`
   files from this patch into the matching paths in your project.
3. Install dependencies from the project root:

   ```bash
   npm install gsap @gsap/react
   ```

4. In your existing homepage component, import `HomeMotion` and render it once
   after the homepage sections, inside the existing page tree:

   ```tsx
   import { HomeMotion } from "@/components/motion/HomeMotion";

   // Keep all existing page sections unchanged, then render:
   <HomeMotion />
   ```

5. To add the video, import `HeroVideoLayer` in the existing Hero component:

   ```tsx
   import { HeroVideoLayer } from "@/components/home/HeroVideoLayer";
   ```

   Place `<HeroVideoLayer />` inside the existing hero's background/media
   wrapper, after the existing poster image and before the existing content.
   The hero/media wrapper must already be `position: relative` (for example,
   Tailwind `relative isolate`). Keep the logo, header, brand headline, text,
   buttons, and their existing styles untouched. Ensure the existing content
   layer sits above the video (`position: relative; z-index: 2`) if required by
   the current markup. The video component imports its own CSS module. If the
   TIMELESS LIVING lockup is not an `h1`, add the non-visual
   `data-brand-lock` attribute to its existing wrapper so it is excluded from
   section reveal selectors.

6. Add your own or properly licensed assets:

   - `public/videos/aleyna-hero.mp4`
   - optionally `public/videos/aleyna-hero-mobile.mp4`

   Keep the existing hero image behind the video. It is the fallback/poster
   whenever playback is unavailable or reduced motion is enabled.

## Checks

Run the project's existing checks from its root:

```bash
npm run typecheck
npm run lint
npm test
npm run i18n:check
npm run build
```

This patch was prepared without a local full checkout of the repository, so
these project-level commands have not been run here. Confirm them in your local
checkout before deploying.
