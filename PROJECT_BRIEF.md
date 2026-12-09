# Project Brief: ALEYNA Turkish Furniture

Premium, trilingual (English `/en`, Amharic `/am`, Tigrinya `/ti`) furniture showcase and inquiry website for ALEYNA Turkish Furniture, Mekelle, Tigray, Ethiopia.

Scope: homepage, catalogue, product detail pages, WhatsApp/phone inquiries, contact and custom-furniture inquiry pages. No checkout or payments. Stack: Next.js (App Router), React, TypeScript, Tailwind CSS v4, lucide-react. Products and categories are managed in Google Sheets, read through a read-only Apps Script JSON endpoint, cached, and backed by local sample data when the feed is not configured or fails. Design: red (#C91520) navigation bar, ivory backgrounds, serif headlines, walnut accents. Red is an accent, not a section background.

## Rules

- Never invent phone numbers, WhatsApp numbers, addresses, opening hours, warranties, delivery promises, certifications, reviews or years in business.
- Missing business data must remain a clearly labelled placeholder in `src/config/business.ts`.
- Keep the existing Next.js application and routes. Do not create a separate project for a new phase.
- Preserve the existing typed product model and catalogue access functions when changing the data source.
- The Google Sheets endpoint is public and read-only; the spreadsheet itself stays restricted to authorized editors.
- Only publish public catalogue fields. Never put Google account credentials, private keys or customer records in the public feed.

## Phase plan

1. Foundation — complete.
2. Premium homepage and visual design — complete.
3. English, Amharic and Tigrinya experience — complete; native-speaker translation review remains recommended.
4. Google Sheets product/category data integration — implementation prepared in this delivery; configure the real feed and run repository checks before considering it complete.
5. Remaining pages and customer inquiry functionality — next phase; continue from existing pages and fill verified gaps without rebuilding completed pages.
6. Quality assurance, accessibility, SEO, performance and deployment handover.
