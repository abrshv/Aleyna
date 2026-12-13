# ALEYNA Collections page update

This ZIP contains the **complete replacement** for:

`src/components/catalogue/CatalogueView.tsx`

## Apply the change

1. Make a backup of your current `src/components/catalogue/CatalogueView.tsx`.
2. Extract this ZIP into the root of your existing ALEYNA project, preserving the folders. Allow it to overwrite `src/components/catalogue/CatalogueView.tsx`.
3. Run `npm run dev` and open `/en/collections` (also check `/am/collections` and `/ti/collections`).

## What changes

- Removes the large `Furniture for every room` category-card section, including the category photos, card names and card links.
- Removes the now-unused `SitePhoto` import.

## What stays working

- Collections page heading and subtitle.
- The All filter and category filter chips.
- Category-specific collection routes.
- Existing product catalogue, search/browser behavior, Google Sheets data source and empty state.
- All translations and existing styling outside the removed section.

No installer script is required. This ZIP provides the real component file directly, avoiding "already applied" installer checks.
