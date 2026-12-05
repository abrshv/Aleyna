# Project Handoff

## Status: Phase 1 and Phase 2 complete

Checks run at the end of Phase 2: `npx tsc --noEmit` clean, `npm run lint` clean, `npm run build` succeeds. Pages were rendered in headless Chromium at 1440, 820 and 390 px (English) and 390 px (Amharic) with no horizontal overflow and no console errors.

## Phase 1 (foundation)
Next.js 16 / React 19 / TypeScript 5 / Tailwind 4. Locale routes `/en /am /ti` with `src/proxy.ts` redirect. Typed dictionaries (en is source; am and ti are DRAFTS needing native review). Self-hosted fonts (Fontsource). Design tokens in `src/app/globals.css`. Business config in `src/config/business.ts`. Honest "being built" page for not-yet-built routes (`src/app/[locale]/[...slug]/page.tsx`).

## Phase 2 (premium homepage and visual design)

### Homepage sections (`src/components/home/`)
Hero (headline, supporting text, Explore Collections + Contact Us) → value strip → collections (8 categories) → featured products (4 SAMPLE cards) → brand introduction → custom-made section → final contact CTA, then footer.

### Photography: IMPORTANT
No photographs are included. They could not be sourced here, and fake or unlicensed URLs are not allowed by the brief. Every image slot shows an original illustrated placeholder (`src/components/ui/FurnitureArt.tsx`). To use a real photo: copy it into `public/images/`, set `{ src, width, height }` for its slot in `src/config/images.ts`, and update the alt text in the dictionaries (they currently describe illustrations). Slot keys: `hero`, `brand`, `custom`, `category-<key>`, `product-<id>`. Use consistent crops: hero 16:12 (landscape), custom 4:3, categories and products 4:5, brand 4:5.

### Sample data
`src/data/sample-products.ts` holds 4 TEMPORARY sample products (no prices, visible "Sample" tag and notice). `src/data/categories.ts` is a temporary local category list. Both mirror the shape the Google Sheets layer will supply.

### Claims
Value-strip and brand copy are positioning statements, not verified facts. Wording lives in `src/i18n/dictionaries/en.ts` (`values`, `about`). Owner must confirm before launch.

### Files created
- `src/config/images.ts`
- `src/data/categories.ts`, `src/data/sample-products.ts`
- `src/components/ui/FurnitureArt.tsx`, `SitePhoto.tsx`, `Reveal.tsx`, `ButtonLink.tsx`, `SectionHeading.tsx`
- `src/components/home/Collections.tsx`, `ProductCard.tsx`, `FeaturedProducts.tsx`, `BrandIntro.tsx`, `CustomSection.tsx`, `ContactCta.tsx`
- `eslint.config.mjs`

### Files modified
- `src/app/globals.css` (card radius 0.25rem, scroll-reveal styles)
- `src/app/[locale]/layout.tsx` (adds `js` class script for reveal)
- `src/app/[locale]/page.tsx` (full homepage)
- `src/components/layout/Logo.tsx` (new original "A in a diamond" mark)
- `src/components/layout/Header.tsx` (active link state, hover underline)
- `src/components/layout/LanguageSwitcher.tsx` (adds `LanguageLinks` for the footer)
- `src/components/layout/Footer.tsx` (brand, links, collections, language links, contact and social placeholders)
- `src/components/home/Hero.tsx`, `ValueStrip.tsx` (rebuilt to the Phase 2 spec)
- `src/config/business.ts` (`whatsappHref` accepts a prefilled message; `heroImage` moved to `images.ts`)
- `src/i18n/dictionaries/en.ts`, `am.ts`, `ti.ts` (new sections; unused keys removed)
- `package.json` (eslint, `lint` script)

### Files deleted
- `src/components/home/HeroIllustration.tsx` (replaced by `FurnitureArt`)

### Known limitations
- "View Details" and category links point to `/{locale}/collections/...`, which shows the "being built" page until product and category pages exist.
- Inquire buttons open WhatsApp only when `whatsappE164` is set; otherwise they go to the contact page.
- Header search icon links to the catalogue; real search comes later.
- Social links show muted names until URLs are set in `business.ts`.
- Amharic and Tigrinya text, including category names, needs native-speaker review.
- A GitHub URL (github.com/abrshv/Aleyna) was provided but could not be accessed from the build environment; changes were not pushed.

### Next task: Phase 3
Per the project owner: Phase 3, "multilingual website implementation". Note: locale routing, the language switcher and dictionaries already exist (Phase 1) and cover the homepage. The original plan listed Phase 3 as the Google Sheets product data layer. Confirm the intended scope before starting.
