# ALEYNA — Furniture Designs (Made-to-Order) Update

This is an additive source-code update for the existing ALEYNA Next.js project. It adds a separate **Furniture Designs** catalogue for designs customers can request to have made. It does not replace or merge the ready-product store catalogue.

## What's included

- Localized routes for English (`/en`), Amharic (`/am`) and Tigrinya (`/ti`).
- Furniture Designs catalogue with category filters.
- Individual design detail pages.
- Made-to-order inquiry form that uses the existing `whatsappHref()` configuration and existing inquiry-message utility.
- No shopping cart, checkout, stock count, or invented prices.
- A homepage preview section.
- A Furniture Designs link in the existing red header and footer.

## Brand protection

The update only adds a new navigation link. It does not change the header's red background, logo, logo spacing, menu styling, language selector, or the existing TIMELESS LIVING headline and hero composition.

## Important before publishing

The included design entries are starter concepts and use the project's existing illustrated `FurnitureArt` placeholders. Replace these with ALEYNA-approved design images/renders and confirmed specifications in `src/data/furniture-designs.ts` before treating them as production-ready catalogue entries. The page explicitly tells customers that size, materials, finish, price and production feasibility are confirmed with ALEYNA before an order is accepted.

The request form uses the existing WhatsApp setting in `src/config/business.ts`. The repository currently has an empty WhatsApp placeholder. Configure the genuine business number there before expecting the form to open a WhatsApp request. It will show a clear contact-page fallback while unconfigured.

## This is an overlay, not a full repository export

Apply it to the existing ALEYNA project. It contains new route/component/data files plus a safe script that inserts the new links and homepage preview into the existing source. It does not include `.env.local`, Google Sheets configuration, product data, node_modules, or other private/local files.
