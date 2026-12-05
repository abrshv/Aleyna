# Project Handoff

## Status: Phase 1 complete

### Done
- Next.js 16 / React 19 / TypeScript 5 / Tailwind 4 project, builds and typechecks cleanly.
- Design tokens in `src/app/globals.css` (`@theme`): brand, brand-dark, ivory, charcoal, walnut, stone, fonts, radii.
- Fonts self-hosted via Fontsource (Playfair Display, Inter, Noto Sans Ethiopic). No external font requests.
- Locale routing `/en`, `/am`, `/ti`. `src/proxy.ts` redirects unprefixed paths (honours `Accept-Language` for am/ti, otherwise en). Next.js 16 uses `proxy.ts` instead of `middleware.ts`.
- Typed dictionaries in `src/i18n/dictionaries/` (en is the source of truth; am and ti are DRAFTS needing native review).
- Language switcher keeps the visitor on the same page.
- Header (responsive, Escape closes menus, aria attributes), footer, skip link, hero, four-item value strip.
- `src/app/[locale]/[...slug]/page.tsx` shows an honest "being built" page for collections, about, custom-made, contact. Unknown paths return 404. Replace each with real pages in later phases (a real route file takes precedence automatically).
- Hero uses a built-in SVG illustration until `heroImage` is set in `src/config/business.ts`.
- Phone and WhatsApp links are hidden until configured.

### Known limitations
- Header search icon links to the catalogue page; real search is Phase 4.
- Metadata is basic (title, description, canonical, hreflang alternates). Full SEO, sitemap, robots in Phase 7.
- `GOOGLE_SHEETS_SETUP.md` is a stub until Phase 3.
- Logo is a placeholder mark; replace `Logo.tsx` when the real logo is supplied.

### Next phase: Phase 2, Homepage sections
Collections preview, featured products (placeholder cards until Phase 3), why-choose-us, custom-made teaser, contact call to action. Add the new strings to all three dictionaries.
