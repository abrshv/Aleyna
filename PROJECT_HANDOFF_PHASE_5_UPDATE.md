# Project Handoff Update — Phase 5

## Status

Phase 5 source overlay prepared on top of the public ALEYNA repository and the previously supplied Phase 4 Google Sheets overlay. The full repository was inspected through its public GitHub files and live Netlify page. The Phase 4 overlay is included again in this combined package for easier application.

## Existing functionality preserved

The repository already contained the localized `/en`, `/am`, and `/ti` routes; homepage; About page; Custom Made page; Contact page; collection routes; product-detail route; shared Header/Footer; dictionary-based translations; inquiry validation; and the Next.js/Tailwind design system. These were extended rather than rebuilt as a new application.

## Phase 5 implementation

- All-collections page now adds image-led category cards while preserving category links and filtering.
- Catalogue search continues to match product names in all three languages.
- Catalogue sorting now offers Recommended, Featured, Name A–Z, Name Z–A, and Custom Order. Recommended prioritizes featured products, then follows Google Sheets sort_order.
- Product detail continues to use the Phase 4 remote image gallery, displays specifications and availability without prices, and displays up to four related products from the same category.
- Product inquiries from product cards and product details now include the product name and full product URL in the localized WhatsApp message.
- If WhatsApp is not configured, the customer is directed to Contact and sees an explicit configuration message.
- Contact and custom inquiry forms include a preferred reply-language selector.
- Custom inquiry form includes an optional image picker with image MIME type and 5 MB size checks. It does not upload the file. The customer is instructed to attach it manually after WhatsApp opens; there is no backend or file-storage service in this phase.
- Added an optional `mapsUrl` business setting. The contact page exposes a Google Maps link only when a valid HTTPS URL is configured.
- Apps Script feed reader now accepts both object and one-item-array response formats. This accommodates the array wrapper observed in the owner's successful API response.
- Added tests for sorting and product inquiry message/URL generation.

## New/updated source files

See `README_PHASE_5.md` for the full file list. The `overlay/` folder contains the combined Phase 4 and Phase 5 files to copy into the original repository root.

## Configuration still required

- Set `GOOGLE_SHEETS_WEB_APP_URL` in `.env.local` and Netlify environment variables.
- Set `NEXT_PUBLIC_SITE_URL=https://aleyna3.netlify.app` in production.
- Add verified phone/WhatsApp numbers, street address, Maps URL, opening hours and social profile links to `src/config/business.ts`.
- Replace sample content with verified Aleyna product records and real product photos.
- Have a native Amharic and Tigrinya speaker review the existing and newly added localized text.

## Verification status

The package was checked for expected files and ZIP integrity. Full TypeScript, ESLint, Vitest, Next.js production build and browser checks were not run because the full repository checkout and dependency tree were not available in the package-generation environment. Run `npm run typecheck`, `npm run lint`, `npm test`, `npm run i18n:check`, and `npm run build` in the actual repository before deploying.

## Next task

Phase 6: quality assurance, performance, accessibility and deployment review. Do not begin Phase 6 until Phase 5 is applied and validated in the original project.
