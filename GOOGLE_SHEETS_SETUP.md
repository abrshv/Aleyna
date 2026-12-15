# ALEYNA Google Sheets Product Catalogue Setup

This project reads a **public, read-only catalogue feed** from Google Apps Script. The Google spreadsheet itself should remain private and editable only by the business owner and trusted editors.

> This integration is designed for the existing ALEYNA Next.js 16 / React 19 / TypeScript application. It replaces the existing `getProducts()` data gateway; it does not create a second website or a public admin panel.

## 1. Create the spreadsheet

1. Create a Google spreadsheet named `ALEYNA Product Catalogue`.
2. Create two tabs with these exact names: `Products` and `Categories`.
3. Import the two CSV templates in `sample-data/` into the matching tabs, or copy their first row as the header row.
4. Keep the spreadsheet's general access restricted. Do not share the spreadsheet publicly.

The Apps Script endpoint publishes only the approved fields listed in `google-apps-script/Code.gs`; it does not publish other tabs, private spreadsheet content, or the internal product/design price columns.

## 2. Products worksheet

The `Products` tab must have these exact headers in row 1:

```text
id,slug,name_en,name_am,name_ti,category_id,description_en,description_am,description_ti,price_etb,image_url,gallery_urls,material_en,material_am,material_ti,color_en,color_am,color_ti,dimensions,featured,available,active,sort_order
```

Rules:

- `id`: stable unique identifier, for example `sofa-001`.
- `slug`: unique URL-safe value, for example `modern-beige-sofa`.
- `category_id`: one of `living`, `bedroom`, `dining`, `sofas`, `tables`, `chairs`, `wardrobes`, `accessories`.
- `name_en`: required English product name. Amharic and Tigrinya names are optional but recommended.
- `price_etb`: optional internal-management field. It may remain in the private worksheet, but the public API whitelist does not publish it and the website does not display product prices.
- `image_url`: direct public HTTPS URL for the main product photo.
- `gallery_urls`: optional additional direct HTTPS image URLs separated with a vertical bar (`|`). Example: `https://cdn.example.com/sofa-side.jpg|https://cdn.example.com/sofa-back.jpg`.
- `featured`: `TRUE` or `FALSE`.
- `available`: `TRUE` or `FALSE`. Leave blank if availability is not confirmed.
- `active`: only rows with `TRUE` are published. Set it to `FALSE` to hide a product without deleting it.
- `sort_order`: lower numbers appear first.

## 3. Categories worksheet

The `Categories` tab must have these exact headers in row 1:

```text
id,slug,name_en,name_am,name_ti,image_url,active,sort_order
```

Use the category IDs listed above. Category IDs are intentionally limited to the eight supported category keys in the current website, so a spreadsheet typo cannot silently create a broken category route. `active=TRUE` publishes the category; `active=FALSE` hides it. If the feed is working and no categories are active, the website shows no categories. The built-in category list is used only when the Google Sheets feed is unavailable.

## 4. Install the Apps Script

1. Open the spreadsheet.
2. Select **Extensions → Apps Script**.
3. Open the `Code.gs` file in this package and copy its complete contents into the Apps Script editor.
4. Save the project with a name such as `ALEYNA Catalogue Feed`.
5. Set the script property `SPREADSHEET_ID` to the spreadsheet ID (the long value between `/d/` and `/edit` in the spreadsheet URL): **Project Settings → Script properties → Add script property**. Do this for both bound and standalone scripts; it is the reliable lookup used by the deployed web app. A bound script can still fall back to its active spreadsheet during manual testing if the property has not yet been set.
6. Do not add `doPost`, edit, delete, or write handlers. This endpoint is read-only by design.

## 5. Deploy a read-only web app

1. In Apps Script, choose **Deploy → New deployment**.
2. Select the deployment type **Web app**.
3. Set **Execute as** to your account (the spreadsheet owner/authorized editor).
4. Set **Who has access** to **Anyone** so the website server can read the public catalogue feed. This makes the endpoint public, not the spreadsheet. Confirm that only approved public catalogue fields are placed in these two tabs.
5. Select **Deploy** and complete Google's authorization flow.
6. Copy the Web app URL ending in `/exec`.
7. Open that URL in a private browser window. It should return JSON with `success`, `updatedAt`, `products`, and `categories`. A successful response with empty arrays is valid when no active rows exist.

If the account or Workspace policy does not offer public web-app access, ask the Workspace administrator about the policy. Do not work around an organization restriction by exposing the spreadsheet itself.

## 6. Configure the Next.js application

Create or update `.env.local` in the project root:

```dotenv
GOOGLE_SHEETS_WEB_APP_URL=https://script.google.com/macros/s/PASTE_DEPLOYMENT_ID/exec
```

Do not prefix this variable with `NEXT_PUBLIC_`. It is read only by the Next.js server. Do not commit `.env.local` or place Google account credentials in any frontend file.

For Netlify, add the same variable in **Site configuration → Environment variables** and trigger a new deploy. The value is the public read-only Apps Script URL, not a Google password or service-account key.

## 7. Test the connection

1. Open the Apps Script `/exec` URL and verify that the response is JSON.
2. Ensure at least one product and one category have `active=TRUE`.
3. Add the endpoint to `.env.local`.
4. Restart the local Next.js dev server after changing environment variables.
5. Open `/en/collections`, `/am/collections`, and `/ti/collections`.
6. Open a product slug at `/{locale}/collections/{slug}`.
7. Check the browser and server logs if the site is using the sample fallback.

The Next.js data fetch is cached for up to one minute. Changes to the sheet may therefore take about one minute to appear. A production redeploy is not required for ordinary product or category edits.

## 8. Add, update, translate, or hide a product

- Add a new row under the exact headers.
- Use a unique `id` and `slug`.
- Use a supported `category_id`.
- Fill `name_en`, `name_am`, and `name_ti` as available. The UI falls back to English if a selected-language value is missing.
- Add localized descriptions and specifications where possible.
- Enter `active=TRUE` only when the product is ready to be public.
- Set `active=FALSE` to unpublish it. Keep the row if you may need it later.
- Set `featured=TRUE` to show it in the homepage featured-products section.
- Set `available=FALSE` to show the unavailable label on the product detail page.
- Set `sort_order` to control display order.

## 9. Product photo URLs

Use direct HTTPS image URLs that can be opened without signing in. A normal Google Drive share page is not necessarily a direct image URL and may not render as a product photo. Prefer an approved image CDN, your own public website asset URL, or a host that provides a direct image URL. Use reasonably optimized landscape or portrait product photographs and consistent crops.

The current integration renders spreadsheet-controlled catalogue images through a small native-image component with an error fallback. This avoids a broad wildcard `remotePatterns` rule and allows the business to change its public image host without a code deployment. The feed normalizer rejects non-HTTPS URLs. The spreadsheet still must contain URLs that are genuinely public and image-readable. Locally configured website photos continue using Next.js `<Image>`.

If an image URL is blank, malformed, inaccessible, or not HTTPS, the website uses the existing ALEYNA illustrated placeholder.

## 10. Error handling and fallback

- Missing `GOOGLE_SHEETS_WEB_APP_URL`: built-in sample products and local category list are used.
- Endpoint unavailable, non-2xx response, invalid JSON, or `success !== true`: built-in sample products and local category list are used.
- A valid response containing empty arrays: the live catalogue is empty; it does **not** silently republish sample products.
- A product row is published only when `active=TRUE`, `id`, `slug`, `name_en`, and a supported `category_id` are present.
- A category row is published only when `active=TRUE`, `id`, and `slug` are valid.
- Product and made-to-order design prices are not part of the public API or website display. Keep any internal price columns in the private worksheet only.
- Only valid HTTPS image URLs are used.

## 11. Update the Apps Script deployment

When the Apps Script code changes, choose **Deploy → Manage deployments**, edit the existing deployment, select a new version, and deploy. The `/exec` URL normally remains the deployment's endpoint. Recheck the JSON response after deploying.

## 12. Privacy and security checklist

- Keep the Google spreadsheet restricted to authorized editors.
- Publish only product and category fields intended for customers.
- Keep `GOOGLE_SHEETS_WEB_APP_URL` server-side (not `NEXT_PUBLIC_`).
- Never store Google passwords, OAuth tokens, or private keys in the repository.
- Do not add a public write endpoint.
- Do not put customer records, supplier prices, purchase costs, or other confidential information in the published catalogue tabs.
