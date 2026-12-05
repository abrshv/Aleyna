# ALEYNA Turkish Furniture website

## Run
```bash
npm install
npm run dev        # http://localhost:3000 (redirects to /en)
npm run typecheck
npm run lint
npm run build && npm start
```
Set `NEXT_PUBLIC_SITE_URL` in production (used for canonical URLs).

## Structure
| Path | Purpose |
|---|---|
| `src/app/[locale]/` | Pages and layout per language |
| `src/i18n/` | Locale config and dictionaries (`en.ts` is the source) |
| `src/config/business.ts` | Business details and placeholders |
| `src/components/layout`, `home`, `ui` | Header, footer, homepage sections, shared UI |
| `src/data/` | Temporary sample categories and products |
| `src/config/images.ts` | Photo slots (placeholders until real photos are set) |
| `src/app/globals.css` | Design tokens (colours, fonts, radii) |
| `src/proxy.ts` | Locale redirect |

## Adding a translation key
Add it to `en.ts` first; TypeScript then requires it in `am.ts` and `ti.ts`.

See `PROJECT_BRIEF.md`, `PROJECT_HANDOFF.md`, `BUSINESS_CONFIGURATION.md`, `GOOGLE_SHEETS_SETUP.md`.
