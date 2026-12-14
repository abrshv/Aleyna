# Apply the ALEYNA Phase 5 package

This ZIP is a **project overlay**, not a fresh standalone Next.js project. It includes the prior Phase 4 Google Sheets overlay plus the Phase 5 updates, so it can be applied to the existing ALEYNA repository in one copy operation.

## Before applying

1. Keep a backup or create a Git commit of your current Aleyna project.
2. Close the running Next.js development server.
3. Extract this ZIP.
4. Open the extracted `overlay` folder.
5. Copy everything inside `overlay` into the root of your existing `Aleyna` project.
6. When Windows asks whether to replace same-name files, choose **Replace**. Do not delete unrelated files from your project.
7. Keep your existing `.env.local`. Do not replace it with `.env.example`.

The overlay contains the Phase 4 source files as well as the Phase 5 replacements. It does not contain the entire original repository, `node_modules`, `.next`, `.git`, or private environment values.

## What Phase 5 changes

- The all-collections page now displays category image cards before the product grid.
- Category chips continue to filter the catalogue.
- Catalogue search continues to match English, Amharic and Tigrinya names.
- Catalogue sorting offers Recommended, Featured, Name A–Z, Name Z–A, and Custom Order. Recommended prioritizes featured products and then follows Google Sheets sort_order.
- Product detail pages retain the Phase 4 remote photo gallery, do not display prices, and show up to four related products from the same category.
- Product inquiries from cards and detail pages include the localized product name and the product page URL in the WhatsApp message.
- If no WhatsApp number is configured, the interface directs customers to Contact and explains that WhatsApp is not configured.
- Contact and custom-made forms include a preferred reply-language selector.
- The custom-made form includes an optional image file picker with image-type and 5 MB size checks.
- The selected reference image is **not uploaded by this site**. The customer is reminded to attach it manually after WhatsApp opens. No upload server or storage backend is part of this phase.
- Contact details support an optional verified Google Maps URL through `business.mapsUrl`.
- The Apps Script data reader accepts either the documented JSON object or the one-item array response observed during the owner's endpoint test.

## Business configuration

Edit `src/config/business.ts` only with details confirmed by the business owner:

- `phoneE164`: phone number, digits only, international format without `+` or spaces.
- `whatsappE164`: WhatsApp number, digits only, international format without `+` or spaces.
- `streetAddress`: exact verified showroom address.
- `mapsUrl`: full verified Google Maps URL beginning with `https://`.
- `openingHours`: confirmed opening hours.
- `social`: confirmed social profile URLs.

Do not invent or guess any of these values. Blank placeholders are intentional.

Set the public site URL in `.env.local`:

```dotenv
NEXT_PUBLIC_SITE_URL=https://aleyna3.netlify.app
```

Set the same `NEXT_PUBLIC_SITE_URL` in Netlify's environment variables for the deploy context you use. Keep the Google Apps Script URL server-only:

```dotenv
GOOGLE_SHEETS_WEB_APP_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
```

Do not prefix the Google Sheets endpoint variable with `NEXT_PUBLIC_`.

## Reference image behavior

The optional custom-inquiry image picker validates an image file and its size. It does not transfer the file to the business. This package has no upload API or storage service. The message sent to WhatsApp states that the customer should attach the file manually after the chat opens. Do not describe this as automatic image upload.

## Test locally

From the project root:

```bash
npm install
npm run typecheck
npm run lint
npm test
npm run i18n:check
npm run build
npm run dev
```

Check these URLs:

- `/en/collections`
- `/am/collections`
- `/ti/collections`
- `/{locale}/collections/{category-slug}`
- `/{locale}/collections/{product-slug}`
- `/{locale}/about`
- `/{locale}/custom-made`
- `/{locale}/contact`

Replace `{locale}` with `en`, `am`, or `ti`.

## Deploy

After all local checks pass:

1. Commit the updated project to the same GitHub repository.
2. Confirm Netlify is building from the intended branch.
3. Add `GOOGLE_SHEETS_WEB_APP_URL` and `NEXT_PUBLIC_SITE_URL` in Netlify environment variables.
4. Add only verified business phone, WhatsApp, street-address, Maps and opening-hours values to `src/config/business.ts`.
5. Deploy and test the live site in all three languages.

Phase 6 quality assurance, broad performance work, and final deployment review are not included in this package.

> **Historical note:** This file documents the Phase 5-only installation process. The latest combined Phase 4–6 package should be installed using `APPLY_PHASE_6.md`.
