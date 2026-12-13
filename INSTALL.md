# Installation

1. Make a backup or commit your current project first.
2. Extract this ZIP.
3. Copy the ZIP's `src` directory into the root of your existing ALEYNA project and allow the listed files to be replaced/merged.
4. Confirm `.env.local` or your hosting environment contains the existing variable:

   `GOOGLE_SHEETS_WEB_APP_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec`

   Keep your real deployment URL private; do not paste credentials into public source files.

5. Confirm the Apps Script JSON response includes all three properties:
   - `products` (array)
   - `categories` (array)
   - `madeToOrderDesigns` (array)

6. Confirm the `MadeToOrderDesigns` worksheet has the exact headers required by the Apps Script `DESIGN_HEADERS`, including `id`, `slug`, `name_en`, `description_en`, `image_url`, `gallery_urls`, `available_for_order`, `active`, and `sort_order`.
7. For a design to display, its row must have:
   - a unique `id`
   - a URL-safe unique `slug` (lowercase letters, numbers and hyphens)
   - `name_en`
   - `available_for_order` set to TRUE
   - `active` set to TRUE
   - a valid HTTPS `image_url` (optional for listing, but required for a real design photo)
8. Put gallery URLs in `gallery_urls` separated by `|`, `;`, or new lines. Only HTTPS URLs are accepted.
9. Run checks:

   ```bash
   npm run typecheck
   npm run lint
   npm test
   npm run build
   ```

10. Run the site and check `/en`, `/en/furniture-designs`, and an individual design URL such as `/en/furniture-designs/your-sheet-slug`. Also check `/am` and `/ti`.

## Cache

The existing Sheets fetch is cached for 300 seconds. A newly added or edited design may take up to five minutes to appear after the API response is correct. During local testing, restart the Next.js dev server if needed.

## Image URL guidance

Use a public direct HTTPS image URL. Example: `https://aleyna3.netlify.app/images/designs/modern-sofa.jpg`. A normal Google Drive share page is not necessarily a direct image URL. The site uses the primary `image_url`, then the first valid gallery image if the primary image is empty.

## Homepage preview order

The current MadeToOrderDesigns schema has no `featured` field. The homepage displays the first three designs according to `sort_order`. Smaller numbers appear first.

## If the API array is missing

The Made to Order sections intentionally render no designs rather than displaying fake local sample designs. Check that the deployed Apps Script response has `madeToOrderDesigns` and that the new worksheet is named exactly `MadeToOrderDesigns`.
