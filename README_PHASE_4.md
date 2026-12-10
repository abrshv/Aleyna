# ALEYNA — Phase 4: Google Sheets catalogue integration

## Important: this is a Phase 4 integration overlay, not a complete clone of the repository

This ZIP was prepared against the public `abrshv/Aleyna` repository and its deployed English page. It contains the new Phase 4 files plus complete replacements for the existing files that Phase 4 needs to change. It does not include the rest of your website source, because this package is intended to be copied **over your existing cloned project**.

Inspected project conventions:

- Next.js App Router with locale routes `/en`, `/am`, `/ti`.
- Next.js 16, React 19, TypeScript, Tailwind CSS 4 and `lucide-react`.
- Existing product model is in `src/data/products.ts` and UI reads products through `getProducts()`, `getProductBySlug()` and `getFeaturedProducts()`.
- Catalogue pages already exist; the current model has `name_en/name_am/name_ti`, `priceEtb`, `mainImage`, `gallery`, `material`, `color`, `available`, `featured`, and an eight-value category key.
- Existing `SitePhoto` uses ALEYNA illustrated fallbacks when there is no configured photo.
- `GOOGLE_SHEETS_SETUP.md` was a stub and is replaced by the operational guide in this package.

## Apply the overlay

1. Download or clone your existing `Aleyna` repository.
2. Make a backup or commit your current work in Git before changing files.
3. Extract this ZIP.
4. Open the inner `overlay` folder.
5. Copy its contents into the root of your existing `Aleyna` project, preserving the folders. Allow the files in the overlay to replace files with the same paths.
6. Do **not** delete the rest of the project. In particular, keep the existing `src/i18n`, locale dictionaries, layout, home hero, business configuration, package files, and all other files that are not in the overlay. The existing Footer is included as a replacement because its collection links now follow the Categories sheet.
7. Copy `.env.example` values into your project's `.env.local` when you receive the Apps Script `/exec` URL. Do not commit `.env.local`.
8. Follow `GOOGLE_SHEETS_SETUP.md` and set `GOOGLE_SHEETS_WEB_APP_URL`.

The ZIP includes complete replacements for these existing files:

- `src/data/products.ts`
- `src/components/ui/SitePhoto.tsx`
- `src/components/home/ProductCard.tsx`
- `src/components/home/FeaturedProducts.tsx`
- `src/components/home/Collections.tsx`
- `src/components/catalogue/CatalogueView.tsx`
- `src/components/catalogue/CatalogueBrowser.tsx`
- `src/components/catalogue/ProductDetail.tsx`
- `src/components/layout/Footer.tsx`
- `src/app/[locale]/collections/[slug]/page.tsx`
- `GOOGLE_SHEETS_SETUP.md`
- `PROJECT_BRIEF.md`

It adds:

- `src/data/product-types.ts`
- `src/data/sample-products.ts`
- `src/data/product-utils.ts`
- `src/data/catalogue.ts`
- `src/lib/sheets/types.ts`
- `src/lib/sheets/normalize.ts`
- `src/lib/sheets/catalogue.ts`
- `src/components/catalogue/ProductGallery.tsx`
- `src/components/ui/RemoteCatalogueImage.tsx`
- `next.config.ts` (clarifies image-host handling)
- `google-apps-script/Code.gs`
- `sample-data/Products.csv`
- `sample-data/Categories.csv`
- `tests/sheets-normalize.test.ts`
- `.env.example`
- `APPLY_PHASE_4.md`
- `PROJECT_HANDOFF_PHASE_4_UPDATE.md`
- `.env.example`
- `APPLY_PHASE_4.md`
- `PROJECT_HANDOFF_PHASE_4_UPDATE.md`

## Run checks in the original project

From the root of your original repository:

```bash
npm install
npm run typecheck
npm run lint
npm test
npm run build
```

This packaging environment did not have network access to clone the repository or install its dependencies. Therefore, the new integration has been written against the inspected source and handoff conventions, but a full Next.js build/test run could not be executed here. Run the commands above after applying it, before deploying.

## Phase boundary

This overlay completes the requested Google Sheets data integration and connects it to the existing homepage/catalogue/product route. It does **not** implement Phase 5 customer inquiry features or add an admin dashboard, checkout, payments, or public spreadsheet editing.

> **Status note:** This is the Phase 4 implementation record. For the current combined Phase 4–6 release overlay, read `README.md`, `APPLY_PHASE_6.md`, `DEPLOYMENT_GUIDE.md`, and `PHASE_6_AUDIT_REPORT.md`.
