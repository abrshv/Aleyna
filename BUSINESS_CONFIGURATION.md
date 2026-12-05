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
| `heroImage` | PLACEHOLDER | Put a licensed/own photo in `public/images/` and set `{ src, width, height }` |

## To confirm with the owner
- Whether "Premium Materials" and "Expert Craftsmanship" are accurate claims for the business.
- Real logo file (SVG/PNG).
- Native-speaker review of Amharic and Tigrinya text.
