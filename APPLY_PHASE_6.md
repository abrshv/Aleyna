# Apply the ALEYNA Phase 6 release overlay

## Before copying

1. Open your existing `Aleyna` repository folder.
2. Commit or back it up.
3. Stop the development server.
4. Extract this ZIP.
5. Open the `overlay` folder.
6. Copy the contents of `overlay/` into the existing project root and replace matching files.
7. Keep your current `.env.local`, `.git`, `node_modules` and `.next` folders.

## Important files changed

- `next.config.ts`: adds response security headers.
- `src/config/business.ts`: validates international phone numbers before generating telephone and WhatsApp links.
- `src/components/forms/InquiryForm.tsx`: improved visible keyboard focus.
- `src/components/catalogue/CatalogueBrowser.tsx`: improved visible keyboard focus.
- `src/components/catalogue/ProductGallery.tsx`: improved visible keyboard focus.

## New files

- `src/app/sitemap.ts`
- `src/app/robots.ts`
- `scripts/phase6-preflight.mjs`
- `scripts/run-phase6-checks.ps1`
- `scripts/run-phase6-checks.sh`
- Phase 6 audit and deployment documents.

## Run the checks

```bash
node scripts/phase6-preflight.mjs
npm run typecheck
npm run lint
npm test
npm run i18n:check
npm run build
```

On Windows, you can run all checks in sequence with:

```powershell
.\scripts\run-phase6-checks.ps1
```

If any command fails, stop and fix the exact error. Do not skip a failing build command and do not deploy a failed build.

## Important release conditions

- Confirm phone and WhatsApp contact numbers with the business owner.
- Confirm the production canonical domain.
- Confirm Google Apps Script environment variable and scope in Netlify.
- Replace sample products and temporary images with approved content.
- Arrange native Amharic and Tigrinya review.
- Complete desktop, tablet, mobile and keyboard browser tests.

Phase 6 does not deploy to Netlify or change the GitHub repository automatically.
