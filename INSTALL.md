# ALEYNA - Live Made-to-Order Google Sheets Integration

This is a source-file patch for the existing ALEYNA Next.js repository, not a full repository ZIP. It replaces the made-to-order data flow so the public website reads only the `madeToOrderDesigns` array returned by your Apps Script endpoint.

## What this patch fixes

- Handles the Apps Script JSON response both as an object and as a one-item array wrapper (`[{...}]`), matching the response you pasted.
- Reads `madeToOrderDesigns` from the server using `GOOGLE_SHEETS_WEB_APP_URL` (also accepts `GOOGLE_SHEETS_API_URL`).
- Uses `cache: "no-store"` so the previous five-minute cache does not hide your latest sheet edits during testing.
- Validates `active` and `available_for_order`, as well as `id`, `slug`, and `name_en`.
- Excludes the malformed fourth row in your sample response because its ID, slug, and name are empty.
- Sorts designs by `sort_order`; the homepage shows the first three valid rows.
- Uses `image_url`, then `gallery_urls`; blank image cells show a placeholder, not a fake photo.
- Replaces the active hardcoded design data file with an empty compatibility export. No sample design records are used by this flow.
- Loads `/[locale]/furniture-designs` and `/[locale]/furniture-designs/[slug]` from Sheets.
- Keeps the homepage order: Featured Products, then MADE TO ORDER, then About ALEYNA.

## Install

1. Back up your current project or commit it to Git.
2. Extract this ZIP.
3. Copy the included `src` folder into the root of your existing ALEYNA project and allow the listed files to be replaced.
4. Confirm your project root `.env.local` contains the existing Apps Script URL:

   ```env
   GOOGLE_SHEETS_WEB_APP_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
   ```

   Do not include quotes or paste the URL into public source code. If your existing product catalogue already uses another env variable, use `GOOGLE_SHEETS_API_URL` or change the variable name in `src/lib/sheets/made-to-order.ts` to match it.

5. Restart Next.js after changing `.env.local`:

   ```bash
   # stop the dev server with Ctrl+C, then
   npm run dev
   ```

6. Check the terminal log. It should show something like:

   ```text
   [ALEYNA made-to-order] API rows: 4; valid active designs: 3.
   ```

   The pasted API response has three valid designs (D002, D003, D004) plus one malformed row with empty ID/slug/name. That malformed row is intentionally excluded.

7. Test:
   - `/en` - homepage preview, up to the first 3 designs
   - `/en/furniture-designs` - full catalogue
   - `/en/furniture-designs/upholstered-platform-bed`
   - `/en/furniture-designs/modern-dining-table`
   - `/en/furniture-designs/sliding-door-wardrobe`
   - Repeat under `/am` and `/ti`

## Images

Your pasted API output has empty `image_url` and `gallery_urls` for D002-D004. The design names/specifications will still display, but the image area will show a neutral placeholder until you add valid direct image URLs to those spreadsheet cells. Use public HTTPS image URLs, for example `https://aleyna3.netlify.app/images/designs/platform-bed.jpg` after you upload the file to `public/images/designs/`.

## Data requirements

Rows are displayed only when:
- `id` is not empty
- `slug` is lowercase letters/numbers separated by hyphens
- `name_en` is not empty
- `active` is TRUE
- `available_for_order` is TRUE

The blank row in the API response is excluded. Correct it or delete it from the sheet.

## Verify

Run your project's checks:

```bash
npm run typecheck
npm run lint
npm run build
```

This patch was checked for ZIP integrity and the standalone normalization logic using a fixture based on the response you supplied. It has not been built inside your full ALEYNA checkout because that full repository is not present in this workspace.
