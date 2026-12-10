# Historical Project Handoff Update — Phase 4: Google Sheets catalogue integration

> Apply this update to the existing `PROJECT_HANDOFF.md` after copying the Phase 4 overlay into the repository. Replace the previous final section `### Next task: Phase 4, Google Sheets integration` with the status and next-task sections below. Preserve all earlier Phase 1–3 history.

## Status: Phase 4 Google Sheets integration was prepared and later committed to the public repository; local verification is still required in the owner's project.

The Phase 4 integration overlay has been prepared against the inspected public repository source and the deployed `/en` site. The application remains the same Next.js 16 / React 19 / TypeScript / Tailwind CSS 4 app with `/en`, `/am`, and `/ti` routes. The existing product and catalogue UI interfaces are retained.

### Data architecture

- `src/lib/sheets/catalogue.ts`: one server-side fetch for the Products and Categories tabs, using `GOOGLE_SHEETS_WEB_APP_URL` and Next.js revalidation set to five minutes.
- `src/lib/sheets/normalize.ts`: maps sheet fields to the existing Product model, validates active rows, prices, booleans, category IDs and HTTPS image URLs.
- `src/lib/sheets/types.ts`: shared catalogue category and API response types.
- `src/data/products.ts`: preserves `getProducts()`, `getProductBySlug()`, `getFeaturedProducts()`, `localizeProduct()` and the product text fallback behavior. These remain the application's catalogue access points.
- `src/data/product-types.ts`, `src/data/product-utils.ts` and `src/data/sample-products.ts`: shared product model, client-safe pure localization helpers and built-in fallback demo data.
- `src/data/catalogue.ts`: category and combined-catalogue accessors.

### Connected UI

- Homepage collection categories read active Categories rows and use translated names and optional category images.
- Homepage featured products read active Products rows.
- Catalogue filters and existing search use the live product/category data.
- Product detail route resolves live product slugs and category slugs.
- Product cards and detail pages display spreadsheet image URLs; product detail supports a selectable image gallery.
- Product material and colour values use the active locale with fallback behavior.
- Existing sample products remain available only when the feed is not configured or fails. A successful feed with zero active products remains an empty live catalogue.
- Footer collection links use the active Categories tab as well.

### Google Apps Script

`google-apps-script/Code.gs` exposes a `doGet()` JSON feed. It publishes only whitelisted product/category columns, requires explicitly active rows, returns `updatedAt`, and contains no write endpoint. The spreadsheet stays private to authorized editors; only the deployed web-app endpoint is public.

### Owner setup and templates

- `GOOGLE_SHEETS_SETUP.md` contains spreadsheet creation, exact headers, Apps Script installation, deployment, `.env.local`, Netlify environment variable, testing, product maintenance, image URL and security instructions.
- `sample-data/Products.csv` and `sample-data/Categories.csv` contain clearly marked inactive demonstration rows.
- `.env.example` documents the server-only `GOOGLE_SHEETS_WEB_APP_URL` variable.
- `tests/sheets-normalize.test.ts` covers product/category validation, active flags, prices, booleans and HTTPS images.

### Important constraints

- Category IDs in the spreadsheet must match one of the eight existing typed category keys: `living`, `bedroom`, `dining`, `sofas`, `tables`, `chairs`, `wardrobes`, `accessories`.
- Only active rows are published. Set `active=TRUE` intentionally when a product/category is ready for public display.
- Remote catalogue photos must be direct publicly readable HTTPS image URLs. Google Drive share-page URLs are not guaranteed to work as image sources.
- The website must be tested with the real deployed Apps Script endpoint before publishing. The real spreadsheet URL and business product information have not been supplied as part of this Phase 4 preparation.

### Verification status

The repository source and deployed page were inspected through their public GitHub and Netlify views. This execution environment could not clone the repository or install the original project's dependencies, so a complete TypeScript/lint/Vitest/Next.js production build was **not run** here. After applying the overlay in the original repository, run:

```bash
npm run typecheck
npm run lint
npm test
npm run build
```

Resolve any errors before deployment and record the results here.

### Historical next-task note

At the time this Phase 4 handoff was written, Phase 5 was the next planned task. The combined Phase 5 overlay in this ZIP supersedes that planning note. Read `PROJECT_HANDOFF_PHASE_5_UPDATE.md` for the current handoff state.
