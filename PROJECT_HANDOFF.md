# Project Handoff

## Status: Phases 1, 2 and 3 complete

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
- The GitHub URL (github.com/abrshv/Aleyna) could not be accessed from the build environment (asks for credentials); nothing was pushed.

## Phase 3 (English, Amharic, Tigrinya)

Checks at the end of Phase 3: `tsc --noEmit` clean, `npm run lint` clean (0 errors, 0 warnings), `npm test` 17/17, `npm run i18n:check` passes, `npm run build` succeeds (about 45 static pages). Browser tests (headless Chromium, 1440 and 390 px) covered every page in en, am and ti: html `lang`, no horizontal overflow, no clipped text, no console errors, canonical and hreflang tags, localized titles, Ethiopic font loaded, language switching, mobile menu, search, filters, empty states and form validation. Result: 0 failures after the fixes listed below.

### Locale architecture
- `src/i18n/config.ts`: supported locales (`en`, `am`, `ti`), default `en`, native names (English / አማርኛ / ትግርኛ), `isLocale()`.
- `src/locales/{en,am,ti}.ts`: all interface text (see `src/locales/README.md`). English defines the `Dictionary` type; am and ti are `DeepPartial<Dictionary>`.
- `src/i18n/get-dictionary.ts`: `getDictionary(locale)` deep-merges the locale over English, so a missing or empty key falls back to English. `findMissingKeys()` reports gaps.
- `src/i18n/translate.ts`: `createT(dict)` returns a typed `t("section.key", { vars })`; unknown keys return the key, never throw.
- `src/i18n/provider.tsx`: `I18nProvider` and `useI18n()` give client components `locale`, `dict` and `t`. Server components call `getDictionary(locale)` directly.
- `src/i18n/paths.ts`: `switchLocalePath()` swaps the locale in a path.
- `src/i18n/metadata.ts`: `buildMetadata()` produces title, description, canonical, hreflang (en, am, ti, x-default) and Open Graph data for every page.

### Routing
- All pages live under `src/app/[locale]/`. `src/proxy.ts` (Next.js 16 replacement for middleware) redirects any path without a locale prefix to `/en...` (`/` -> `/en`, `/contact` -> `/en/contact`). The browser language is deliberately not used; English is the default.
- The layout calls `notFound()` for an invalid locale. `[locale]/[...slug]/page.tsx` triggers `[locale]/not-found.tsx` for unknown paths under a valid locale, which is localized and returns a real HTTP 404 with `noindex`. `[locale]/error.tsx` is the localized error boundary.
- Routes: `/[locale]`, `/about`, `/contact`, `/custom-made`, `/collections`, `/collections/[slug]` (category slug such as `sofas`, or product slug such as `sample-sofa`).

### Language selector
Header dropdown (desktop and mobile, shows English / አማርኛ / ትግርኛ) and a language row inside the mobile menu and the footer. Switching keeps the equivalent page, query string and hash (`/en/collections/sofas?x=1#top` -> `/ti/collections/sofas?x=1#top`). Links are real `<a href>` with `hreflang`.

### Product translations
`src/data/products.ts` defines `Product` with `name_en/name_am/name_ti` and `description_en/description_am/description_ti`, matching the planned Sheets columns. `localizeProduct()` / `pickField()` choose the field for the active language. Fallback order: selected language, English, the other language, then the slug (names only). The returned `lang` is set on the element so screen readers pronounce fallback text correctly. `getProducts()`, `getProductBySlug()` and `getFeaturedProducts()` are the only data access points; Phase 4 replaces their bodies.

### Typography
Playfair Display (Latin headings), Noto Serif Ethiopic (Ethiopic headings), Noto Sans Ethiopic and Inter (body), all self-hosted via Fontsource with fallbacks. Amharic and Tigrinya get taller line-height, no forced uppercase, reduced letter-spacing, and `overflow-wrap` rules. `scroll-padding-top` keeps focused fields clear of the sticky header.

### Pages built in this phase (to exercise the translations)
About, Contact, Custom Made, Collections (category links, name search across all languages, result count, empty/error/loading states), product detail, localized 404/error. Forms have no backend: valid input opens a prefilled WhatsApp message once `whatsappE164` is set in `src/config/business.ts`; until then the form shows a clear "not set up yet" message.

### Files created
`src/locales/{en,am,ti}.ts` and `README.md` (moved from `src/i18n/dictionaries/`), `src/i18n/{translate,provider,paths,metadata}.ts`, `src/data/products.ts` (replaces `sample-products.ts`), `src/lib/inquiry.ts`, `src/components/ui/{PageHeader,StatePanel}.tsx`, `src/components/catalogue/{CatalogueBrowser,CatalogueView,ProductDetail}.tsx`, `src/components/forms/InquiryForm.tsx`, `src/app/[locale]/{about,contact,custom-made}/page.tsx`, `src/app/[locale]/collections/page.tsx`, `collections/[slug]/page.tsx`, `collections/loading.tsx`, `src/app/[locale]/{not-found,error}.tsx`, `tests/i18n.test.ts`, `vitest.config.ts`.

### Files modified
`src/proxy.ts` (always redirect to `/en`), `src/i18n/get-dictionary.ts` (fallback merge, missing-key report), `src/app/[locale]/layout.tsx` (provider, localized metadata, Ethiopic serif), `src/app/[locale]/[...slug]/page.tsx` (now only triggers the 404), `src/app/globals.css`, `src/components/layout/{Header,LanguageSwitcher}.tsx`, `src/components/home/{ProductCard,FeaturedProducts}.tsx`, imports in all components (`@/locales/en`), `package.json` (scripts `test`, `i18n:check`; vitest).

### Bugs found and fixed during testing
- Form inputs lost focus on every keystroke (component defined inside render). Fixed.
- Unknown URLs returned HTTP 200 (soft 404) because of a page-level `loading.tsx`. Removed; real 404 with `noindex` now.
- Redundant About page title. Fixed.

### Missing translations
None missing: `npm run i18n:check` reports `en`, `am`, `ti` complete. BUT Amharic and Tigrinya are machine-assisted drafts and have NOT been reviewed by native speakers. Review priority list is in `src/locales/README.md`.

### Known limitations
- `business.openingHours` and `business.streetAddress` are single-language strings (shown as-is).
- Product images from Google Sheets need `images.remotePatterns` in `next.config.ts` and use of `mainImage` / `gallery`; the photo-slot system currently only reads `src/config/images.ts`.
- No sitemap or robots.txt yet; no JSON-LD. Search is client-side name matching only and is not stored in the URL.
- Contact and custom forms depend on a configured WhatsApp number.

### Next task: Phase 4, Google Sheets integration
Read-only Apps Script JSON endpoint, column mapping to `Product` (including `name_*`, `description_*`), caching and revalidation, local sample-data fallback on failure, remote image configuration, and `GOOGLE_SHEETS_SETUP.md`. Do not start before instructed.
