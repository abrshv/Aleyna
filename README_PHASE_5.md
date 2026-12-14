# ALEYNA Turkish Furniture — Phase 5 package

## Package type

A combined Phase 4 + Phase 5 source overlay for the existing ALEYNA Next.js repository. Copy the contents of `overlay/` into the existing project root. This is not a complete independent repository export.

## Existing architecture retained

- Next.js App Router, React, TypeScript and Tailwind CSS v4.
- Locale routes `/en`, `/am`, `/ti`.
- Existing shared header, footer, typography, color tokens and UI components.
- Google Sheets read-only Apps Script catalogue service with five-minute revalidation and local sample fallback.
- Existing localized About, Custom Made and Contact pages.

## Phase 5 features

### Collections

- Sheet-driven category cards on the all-collections page.
- Existing category links/filter chips.
- Search across the product name fields for English, Amharic and Tigrinya.
- Sorting by Recommended, Featured, Name A–Z, Name Z–A and Custom Order.
- Product and made-to-order design prices are not displayed. The public Apps Script feeds do not expose the internal price columns.
- Existing loading/error/empty-state components are retained.

### Product details

- Existing Phase 4 remote main image and thumbnail gallery.
- Product name and description localized to the selected route.
- Material, colour, dimensions and availability. Prices are not displayed.
- Up to four related products from the same category.
- Product-specific WhatsApp inquiry containing the localized product name and its full page URL.
- Clear Contact-page fallback when a WhatsApp number has not been configured.

### About, Custom Made and Contact

The About page and the page structures already existed in the base repository and are preserved. The existing custom-made process and Contact page remain in place.

- Contact and custom-made forms now ask the preferred reply language.
- Custom-made form adds an optional reference image picker.
- Reference image file type and maximum size (5 MB) are validated.
- No image is uploaded automatically. The customer must attach the file manually in WhatsApp after the chat opens.
- Contact page supports a verified Google Maps URL via `business.mapsUrl`.
- Phone, WhatsApp, exact street address, Maps URL, opening hours and social links remain blank placeholders until supplied by the business.

## Important files added or updated

- `src/locales/phase5.ts`
- `src/lib/catalogue-sort.ts`
- `src/lib/product-inquiry.ts`
- `src/components/catalogue/CatalogueBrowser.tsx`
- `src/components/catalogue/CatalogueView.tsx`
- `src/components/catalogue/ProductDetail.tsx`
- `src/components/forms/InquiryForm.tsx`
- `src/components/home/ProductCard.tsx`
- `src/app/[locale]/collections/[slug]/page.tsx`
- `src/app/[locale]/contact/page.tsx`
- `src/app/[locale]/custom-made/page.tsx`
- `src/config/business.ts`
- `src/lib/sheets/catalogue.ts` (supports single-item-array Apps Script response)
- `tests/phase5.test.ts`

The ZIP also carries the Phase 4 Google Sheets integration overlay, Apps Script, CSV templates, and setup documentation so this package can be applied as one combined overlay.

## Owner configuration still required

- Google Sheets URL in local `.env.local` and Netlify environment variables.
- Public site URL (`NEXT_PUBLIC_SITE_URL`).
- Verified phone and WhatsApp numbers.
- Verified street address and Google Maps URL.
- Opening hours and social profile URLs.
- Real furniture photography and final product data.
- Native-speaker review of Amharic and Tigrinya UI text.

## Tests

New unit tests in `tests/phase5.test.ts` cover catalogue sort ordering and product inquiry URL/message generation. Run the full original project suite from the actual repository root:

```bash
npm run typecheck
npm run lint
npm test
npm run i18n:check
npm run build
```

A full production build and browser QA were not run in the package-generation environment because the full repository and its installed dependencies were not available as a local checkout. Do not treat the package as deployed or production-verified until those commands and manual browser checks pass.

## Phase boundary

Phase 5 only. Phase 6 QA, performance optimization and final deployment validation are not started here.

> **Status note:** This is the Phase 5 feature record. Phase 6 additions and release conditions are documented in `README.md`, `DEPLOYMENT_GUIDE.md`, and `PHASE_6_AUDIT_REPORT.md`.
