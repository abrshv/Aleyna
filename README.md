# ALEYNA Made-to-Order Google Sheets Integration

This is a targeted source-file patch for the public ALEYNA Next.js repository. It connects the Made to Order homepage preview, catalogue page, and detail pages to the `madeToOrderDesigns` array returned by the existing Google Apps Script feed.

## What this patch changes

- Removes the hardcoded six-record sample catalogue from the active Made to Order flow. `src/data/furniture-designs.ts` now provides the shared TypeScript type only.
- Adds `getMadeToOrderDesigns()` and a row normalizer that reads `madeToOrderDesigns` from the existing `GOOGLE_SHEETS_WEB_APP_URL` endpoint.
- Uses `image_url` and `gallery_urls` from the MadeToOrderDesigns worksheet instead of generated FurnitureArt illustrations.
- Makes the homepage preview show the first three active/orderable designs by `sort_order`. There is no `featured` column in the current sheet schema, so sort order controls the preview.
- Makes the full catalogue and individual detail routes load records by their sheet `slug`.
- Displays category, materials, colors, dimensions, customization options, lead time and price information on design detail pages when values are provided.
- Moves the homepage MADE TO ORDER preview after Featured pieces, matching the requested section order.
- Leaves the existing Products and Categories handling in place, including the store's existing product fallback behavior. There is intentionally no hardcoded made-to-order fallback.

## Important

This archive contains changed source files, not a full repository checkout. Copy/merge the `src` folder into the existing repository and replace the listed files. Do not run an installer script.
