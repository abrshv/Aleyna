# ALEYNA catalogue update

## What changed

- Removed product price displays from homepage product cards, collection cards, search results, related products and product detail pages.
- Removed price displays from made-to-order design detail pages.
- Changed product-card inquiry buttons to “Inquire About This Product”.
- Replaced price sorting with Recommended, Featured, Name A–Z, Name Z–A and Custom Order.
- Recommended is the default. It puts featured products first, then follows the Google Sheets `sort_order` value.
- Featured puts highlighted products first and alphabetizes products within each group.
- Custom Order follows the Google Sheets `sort_order` value.
- The public Apps Script feeds no longer publish `price_etb` or `price_type`. The worksheet columns can stay in Google Sheets for internal management.
- Existing branding, images, videos, animations, inquiry flow and Google Sheets connection settings are preserved.

## Important deployment steps

1. Keep the existing Google Sheets `price_etb` and `price_type` columns if staff still need them internally. Do not delete the columns from the spreadsheets.
2. Open the Apps Script project connected to the catalogue spreadsheet. Replace its `Code.gs` contents with the updated `google-apps-script/Code.gs` file from this ZIP.
3. Save the Apps Script project, then open **Deploy → Manage deployments**, edit the existing web-app deployment, select **New version**, and deploy it. This is required for the public API to stop returning those fields.
4. Deploy the updated Next.js project to Netlify using the same environment variables that were already configured for ALEYNA. Do not replace private environment values with the placeholders in `.env.example`.

## Local checks

The updated TypeScript and TSX files passed syntax transpilation, and the five catalogue sorting modes passed direct behavior checks. A full `npm run build` and the Vitest suite could not be run in this environment because `npm ci` did not complete and the project dependencies were not available here.
