# Phase 5 change log

1. Reused the Phase 4 Google Sheets source and extended the Collections page with image-led category cards.
2. Added client-side sorting with localized product-name collation and missing-price handling.
3. Kept the existing search and category routes.
4. Kept the existing remote product gallery and added same-category related products to product detail pages.
5. Made product inquiries specific by embedding the product name and canonical product URL in WhatsApp text.
6. Added an explicit Contact-page fallback if a WhatsApp number is not configured.
7. Added preferred reply-language selection to the shared inquiry form.
8. Added optional reference-image selection to custom inquiries, with image-type and 5 MB validation. The file is not uploaded; the customer attaches it manually in WhatsApp.
9. Added an optional verified Google Maps link setting for the Contact page.
10. Added compatibility for the one-item array response shape returned by the owner's Apps Script endpoint test.
11. Added unit tests for sorting and inquiry-message URL composition.
