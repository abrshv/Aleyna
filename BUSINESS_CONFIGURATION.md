# Business Configuration

All values live in `src/config/business.ts`. Empty values are placeholders; the website hides the related link or shows "Coming soon" until they are filled.

| Field | Status | Format |
|---|---|---|
| `phoneE164` | PLACEHOLDER | Digits only with country code, e.g. `2519XXXXXXXX` |
| `whatsappE164` | PLACEHOLDER | Same format |
| `streetAddress` | PLACEHOLDER | Exact address, only when confirmed |
| `openingHours` | PLACEHOLDER | Only when confirmed |
| `social.*` | PLACEHOLDER | Full profile URLs |
| `siteUrl` | Set via `NEXT_PUBLIC_SITE_URL` | e.g. `https://example.com` |
| Photos (`src/config/images.ts`) | PLACEHOLDER | Put licensed/own photos in `public/images/` and set `{ src, width, height }` per slot |

## To confirm with the owner
- Whether "Premium Materials" and "Expert Craftsmanship" are accurate claims for the business.
- Real logo file (SVG/PNG).
- Native-speaker review of Amharic and Tigrinya text.

- Homepage positioning statements (Premium Materials, Elegant Designs, Quality Craftsmanship, Custom Solutions) are not verified claims.
- Real products, categories and prices to replace the sample data.

- `openingHours` and `streetAddress` are shown exactly as typed (not translated); enter text suitable for all three languages or ask for per-language fields.
- Amharic and Tigrinya text needs native-speaker review (`src/locales/README.md`).
