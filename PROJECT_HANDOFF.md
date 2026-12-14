# ALEYNA Turkish Furniture — Project Handoff

## Release status

**Release candidate; not yet certified production-ready.** The production website and public GitHub documentation were inspected on 10 December 2026. The complete repository checkout and installed dependency tree were not available in the execution workspace, so a full `tsc`, ESLint, Vitest, i18n check, Next.js production build and headless-browser suite could not be run here. Do not describe this handoff as a successful production certification until those checks pass from the real repository root.

## Project overview

- **Business:** ALEYNA Turkish Furniture
- **Location:** Mekelle, Tigray, Ethiopia
- **Purpose:** Premium furniture catalogue and customer inquiry website
- **Languages:** English (`/en`), Amharic (`/am`), Tigrinya (`/ti`)
- **Framework:** Next.js App Router, React, TypeScript, Tailwind CSS v4
- **Hosting:** Netlify
- **Product data:** Private Google spreadsheet accessed through a public read-only Apps Script JSON endpoint
- **Commerce scope:** Showcase and inquiries only. No cart, checkout or online payment system is part of this project.

## Architecture and design

The repository uses a Next.js 16 / React 19 / TypeScript / Tailwind CSS v4 architecture. Locale pages live under `src/app/[locale]/`. Shared UI lives in `src/components/`; localized dictionaries are under `src/locales/`; internationalization helpers are under `src/i18n/`; business configuration lives in `src/config/business.ts`; and catalogue access is kept behind the data access functions in `src/data/` / `src/lib/sheets/`.

The visual identity follows the supplied design direction: premium red navigation accent (#C91520), ivory backgrounds, walnut accents and serif headlines. Red is an accent, not a full-page background.

## Phase 1 — Foundation

- Next.js App Router project, React, TypeScript and Tailwind CSS v4.
- Locale-prefixed routes `/en`, `/am`, `/ti`; root paths redirect to English.
- Typed locale dictionaries and self-hosted Fontsource typography.
- Design tokens in `src/app/globals.css`.
- Central business configuration in `src/config/business.ts`.

## Phase 2 — Premium homepage

Homepage sections include hero, brand-value strip, collections, featured products, brand introduction, custom-made section, contact CTA and footer. The original image slots used the locally drawn ALEYNA furniture illustration fallback until owner-provided or licensed photography is installed. Do not use invented or unlicensed photo URLs.

Brand-positioning phrases such as “Premium Materials”, “Elegant Designs”, “Quality Craftsmanship” and “Custom Solutions” need owner approval before being treated as factual claims.

## Phase 3 — Multilingual pages

- English, Amharic and Tigrinya locale routes.
- Locale-aware navigation and language switching.
- Localized About, Contact, Custom Made and Collections pages, product detail routes, not-found and error pages.
- Product names and descriptions select the requested locale and use a documented fallback when translations are missing.
- Metadata helper supports localized titles, descriptions, canonical URLs, hreflang and Open Graph metadata.
- Amharic and Tigrinya text is machine-assisted draft content and still needs native-speaker review.

## Phase 4 — Google Sheets catalogue

The owner created a spreadsheet with `Products` and `Categories` tabs, deployed Apps Script as a read-only web app, and supplied a successful endpoint response with one active sofa (`SOFA-001`) and an active `sofas` category.

Implementation characteristics:

- Apps Script `doGet()` reads the two approved worksheets and returns whitelisted product/category fields as JSON.
- No `doPost()` or public spreadsheet write functionality is included.
- `SPREADSHEET_ID` is stored in Apps Script Script Properties.
- The spreadsheet itself remains private to authorized editors; only the public catalogue feed is exposed.
- Next.js reads `GOOGLE_SHEETS_WEB_APP_URL` on the server. Never rename this to a `NEXT_PUBLIC_` variable.
- The Next.js fetch uses five-minute revalidation and local sample-data fallback when the endpoint is unavailable or invalid.
- Product and category rows are normalized; inactive rows and unsupported category IDs are ignored.
- Product image fields accept public HTTPS URLs; malformed or inaccessible images fall back to the ALEYNA illustration.

See `GOOGLE_SHEETS_SETUP.md` for the exact column names, deployment and product-update workflow.

## Phase 5 — Catalogue and customer inquiries

The combined Phase 5 overlay includes:

- Category image cards on the all-collections page.
- Search across product names in English, Amharic and Tigrinya.
- Price-free product cards and detail pages, with Recommended, Featured, Name A–Z, Name Z–A, and Custom Order sorting. Recommended prioritizes featured products, then follows Google Sheets sort_order.
- Product detail pages with gallery, description, category, material, color, dimensions, availability and related products. Product prices are not displayed.
- Product-specific WhatsApp inquiry text with the localized product name and product-page URL.
- Contact and custom-made forms with preferred response language.
- Optional custom-made reference image selector with file-type and 5 MB size checks.
- Optional verified Google Maps link.

**Reference image limitation:** the selected image is not uploaded or transmitted by this site. The customer must attach it manually after WhatsApp opens. There is no file upload backend or storage service.

**Contact limitation:** when the WhatsApp number is empty or invalid, the app directs users to the Contact page instead of creating a WhatsApp link.

## Phase 6 — Quality assurance and deployment handover

The Phase 6 overlay adds:

- `src/app/sitemap.ts`: localized URLs for static pages, active categories and active non-sample products.
- `src/app/robots.ts`: crawler rules and sitemap URL.
- Conservative security response headers in `next.config.ts`.
- International phone-number validation before producing `tel:` and `wa.me` links.
- Visible keyboard-focus outlines on the Phase 5 catalogue controls, product gallery and inquiry form inputs.
- `scripts/phase6-preflight.mjs` to check required project files, npm scripts, environment variable naming, `.gitignore`, and known owner configuration placeholders without printing secret values.
- `scripts/run-phase6-checks.ps1` and `scripts/run-phase6-checks.sh` to run the release commands in sequence.
- `DEPLOYMENT_GUIDE.md`, `BUSINESS_CONFIGURATION.md` and `PHASE_6_AUDIT_REPORT.md`.

## Live checks performed — 10 December 2026

Public routes were opened on the production Netlify site:

- English, Amharic and Tigrinya home pages.
- Collections page in all three languages.
- About Us, Custom Made and Contact in all three languages.
- English product detail for `/en/collections/modern-beige-sofa`.

The live English product page showed Modern Beige Sofa, ETB 45,000, its description, Fabric material, Beige color, dimensions and Available status. The custom-made page showed preferred reply language and a reference image picker with a note that the site does not upload the image.

These checks confirm route/content reachability only. They do not prove keyboard behavior, responsive layout, form submission, browser console cleanliness, Core Web Vitals, or end-to-end Apps Script freshness.

## Known launch blockers and pending owner actions

1. The live site currently displays “Phone: Coming soon” and “WhatsApp: Coming soon”. Add verified phone and WhatsApp numbers and test the links before launch.
2. Add the verified street address, Google Maps URL and opening hours only if the owner wants to publish them.
3. Add confirmed social profile URLs.
4. Replace demo products and sample rows with verified inventory, prices, descriptions, availability and translations.
5. Add genuine owner-supplied or licensed product and showroom photos, with direct HTTPS URLs and meaningful alt text.
6. Arrange native-speaker review of Amharic and Tigrinya.
7. Confirm that Netlify has `GOOGLE_SHEETS_WEB_APP_URL` (Builds + Functions) and `NEXT_PUBLIC_SITE_URL` (Builds), then redeploy.
8. Verify `/sitemap.xml` and `/robots.txt` after merging the Phase 6 overlay.
9. Complete desktop, laptop, tablet and mobile visual checks, plus keyboard-only and screen-reader checks.

## Required release checks

Run from the full existing project root:

```bash
node scripts/phase6-preflight.mjs
npm run typecheck
npm run lint
npm test
npm run i18n:check
npm run build
```

On Windows, run `scripts/run-phase6-checks.ps1`. On macOS/Linux, run `scripts/run-phase6-checks.sh`.

A non-zero exit code is a release failure. Resolve all errors, save the successful build log, and complete browser checks before calling the website production-ready.

## Deployment

See `DEPLOYMENT_GUIDE.md` for Netlify setup, environment variables, domain configuration, post-deploy smoke tests, image handling, spreadsheet operations and troubleshooting.

## Project boundaries

Do not add payment/checkout, a customer database, automatic reference-image upload, public spreadsheet editing or fabricated business details as part of this phase. Phase 6 is a QA and handover phase, not a new redesign.
