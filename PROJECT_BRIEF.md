# Project Brief: ALEYNA Turkish Furniture

Premium, trilingual (English `/en`, Amharic `/am`, Tigrinya `/ti`) furniture showcase and inquiry website for ALEYNA Turkish Furniture, Mekelle, Tigray, Ethiopia.

**Scope:** catalogue, product pages, WhatsApp/phone inquiries, contact and custom-furniture inquiry pages. No checkout or payments.
**Stack:** Next.js (App Router), React, TypeScript, Tailwind CSS v4, lucide-react.
**Products:** managed in Google Sheets, read through a read-only Apps Script JSON endpoint, cached, with local sample-data fallback.
**Design:** red (#C91520) nav bar, ivory backgrounds, serif headlines, walnut accents. Red is an accent, not a section background.

## Rules
- Never invent phone numbers, WhatsApp numbers, addresses, opening hours, warranties, delivery promises, certifications, reviews or years in business.
- Missing data = a labelled placeholder in `src/config/business.ts`.
- Work in phases; read this file and PROJECT_HANDOFF.md first; preserve working code.

## Phases
1 Foundation (done) · 2 Homepage sections · 3 Product data layer (Sheets) · 4 Catalogue, search, filters · 5 Product detail pages · 6 Contact, custom inquiry, WhatsApp/phone · 7 SEO, accessibility, performance · 8 QA and deployment notes
