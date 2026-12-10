# ALEYNA Business Configuration

All business details are kept in `src/config/business.ts`. Empty values are intentional placeholders. Do not publish guessed contact information.

| Setting | Current state | What the owner must supply |
|---|---|---|
| `phoneE164` | Placeholder | Confirmed phone number with country code, digits only (a leading `+` is also accepted by the Phase 6 normalizer) |
| `whatsappE164` | Placeholder | Confirmed WhatsApp number with country code |
| `streetAddress` | Placeholder | Exact showroom street address, only if the owner wants it public |
| `mapsUrl` | Placeholder | Verified public Google Maps URL for the showroom |
| `openingHours` | Placeholder | Confirmed opening hours |
| `social.facebook` | Placeholder | Official Facebook profile URL |
| `social.instagram` | Placeholder | Official Instagram profile URL |
| `social.tiktok` | Placeholder | Official TikTok profile URL |
| `social.telegram` | Placeholder | Official Telegram profile URL |
| `siteUrl` | Defaults to the current Netlify domain | Set `NEXT_PUBLIC_SITE_URL` to the final canonical HTTPS domain |

## Environment variables

Local `.env.local` (never commit this file):

```dotenv
GOOGLE_SHEETS_WEB_APP_URL=https://script.google.com/macros/s/DEPLOYMENT_ID/exec
NEXT_PUBLIC_SITE_URL=https://aleyna3.netlify.app
```

`GOOGLE_SHEETS_WEB_APP_URL` is server-side only. Do not rename it to `NEXT_PUBLIC_GOOGLE_SHEETS_WEB_APP_URL`.

## Content that still needs owner approval

- Real product names, descriptions, prices, categories and availability in the private spreadsheet.
- Real product and showroom photography, with usage rights confirmed.
- Confirmation that the phrases “Premium Materials”, “Quality Craftsmanship” and “Custom Solutions” accurately describe the business.
- Final logo artwork, if a supplied brand logo should replace the current original mark.
- Native-speaker review of Amharic and Tigrinya text.

No address, phone number, warranty, delivery promise, review, certification or business history should be invented.
