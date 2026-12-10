# Project Brief: ALEYNA Turkish Furniture

## Product objective

A premium, trilingual furniture showcase and inquiry website for ALEYNA Turkish Furniture in Mekelle, Tigray, Ethiopia. Languages: English (`/en`), Amharic (`/am`), and Tigrinya (`/ti`). The website presents furniture collections and product details, supports product discovery, and guides customers to contact ALEYNA. It is not an online checkout or payment application.

## Technology

- Next.js App Router
- React
- TypeScript
- Tailwind CSS v4
- lucide-react
- Google Sheets as the owner-managed public product catalogue source
- Google Apps Script as a read-only JSON feed
- Netlify hosting

## Design direction

Premium red navigation accent (#C91520), warm ivory background, walnut accents and serif display typography. Retain the established site design; do not redesign completed pages without a specific issue.

## Product data and security

The public Apps Script feed whitelists product and category fields only. The spreadsheet itself must remain private to authorized editors. `GOOGLE_SHEETS_WEB_APP_URL` is server-side only and must never be prefixed with `NEXT_PUBLIC_`. Google account credentials, private supplier information and customer records must never be placed in the public catalogue.

## Business accuracy rules

Never invent telephone numbers, WhatsApp numbers, street addresses, opening hours, warranties, delivery promises, certifications, customer reviews or years in business. Empty values in `src/config/business.ts` are intentional placeholders. Brand positioning statements must be confirmed by the owner before being treated as factual claims.

## Phase status

1. Foundation and application architecture — established in repository.
2. Premium homepage and visual identity — present in deployed site.
3. English, Amharic and Tigrinya routes and translations — present; native-speaker review remains required.
4. Google Sheets catalogue integration — Apps Script endpoint tested successfully by owner with one active sofa row; full project build verification remains outstanding.
5. Catalogue pages and inquiry interactions — visible on current live site; the custom form reference photo is selected locally and is not uploaded automatically.
6. Quality assurance and deployment handover — this package adds metadata routes, security headers, contact-number validation, preflight scripts and operational documentation. A complete repository build/browser certification remains pending until the complete checkout is run through the release checks.
