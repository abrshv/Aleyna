# ALEYNA Deployment and Operations Guide

This guide assumes the existing ALEYNA Next.js App Router project is deployed through Netlify and connected to the public GitHub repository. It does not claim to have deployed changes on the owner's behalf.

## 1. Before deployment

1. Back up the current repository or create a Git commit.
2. Apply the Phase 4–6 overlay to the existing project root. Do not replace the whole project with the overlay folder.
3. Preserve `.env.local`; do not commit it.
4. Confirm that `Products` and `Categories` are the exact spreadsheet tab names and that only approved public catalogue fields are stored in them.
5. Confirm that Apps Script is deployed as a read-only Web App and returns `success: true`.
6. Replace demo rows and sample photos with real, owner-approved content.
7. Fill only business details confirmed by the owner in `src/config/business.ts`.

## 2. Local environment

Create `.env.local` in the project root:

```dotenv
GOOGLE_SHEETS_WEB_APP_URL=https://script.google.com/macros/s/DEPLOYMENT_ID/exec
NEXT_PUBLIC_SITE_URL=https://aleyna3.netlify.app
```

- `GOOGLE_SHEETS_WEB_APP_URL` must be the Apps Script `/exec` URL and must remain server-side.
- `NEXT_PUBLIC_SITE_URL` is public and is used for canonical metadata, the sitemap, and product inquiry links.
- Never put Google account passwords, service-account keys, or spreadsheet edit credentials in either variable.
- Restart the local development server after changing `.env.local`.

Install and check:

```bash
npm install
node scripts/phase6-preflight.mjs
npm run typecheck
npm run lint
npm test
npm run i18n:check
npm run build
npm run dev
```

Or on Windows PowerShell:

```powershell
.\scripts\run-phase6-checks.ps1
```

## 3. Netlify configuration

1. Open the ALEYNA site in Netlify.
2. Confirm the linked repository and production branch are the intended ones.
3. Use the Next.js build command `npm run build`. Let Netlify's Next.js integration manage its runtime output; do not force a static `out` publish directory for this server-rendered app.
4. In Project configuration → Environment variables, add:

| Variable | Value | Scope |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Current canonical HTTPS site URL | Builds |
| `GOOGLE_SHEETS_WEB_APP_URL` | Public read-only Apps Script `/exec` URL | Builds and Functions |

5. Add any other required business config through code review, not through a public client-side variable.
6. Trigger a new production deploy after environment-variable changes. Existing deployed builds and functions do not receive newly edited values until redeployed.
7. Inspect the deploy log and confirm `npm run build` succeeds.

Do not add a single-page-app catch-all rewrite such as `/* /index.html 200`; it can override Next.js server routes and metadata handlers. Do not set `NETLIFY_NEXT_PLUGIN_SKIP=true` for this server-rendered deployment.

## 4. Optional custom domain

1. In Netlify, open Domain management and add the domain that the business owns.
2. Follow the exact DNS records Netlify provides for that domain. Do not copy DNS values from another website or guess records.
3. Wait for Netlify to confirm domain verification and TLS provisioning.
4. Update `NEXT_PUBLIC_SITE_URL` to the verified canonical HTTPS domain.
5. Trigger a fresh deploy and check canonical tags, the sitemap, robots.txt and WhatsApp product links.

## 5. Post-deploy smoke test

Open these routes in a browser:

- `/en`, `/am`, `/ti`
- `/{locale}/collections`
- `/{locale}/collections/sofas` (only when the `sofas` category is active)
- `/{locale}/collections/{real-product-slug}`
- `/{locale}/about`
- `/{locale}/custom-made`
- `/{locale}/contact`
- `/sitemap.xml`
- `/robots.txt`

Replace `{locale}` with `en`, `am`, or `ti` and use an actual active product slug.

Verify:

- Language selection keeps the same page where an equivalent page exists.
- Product name, description, material and colour use the selected language or the documented fallback.
- Search, category filtering and sorting work with a keyboard and touch input.
- Product main image and gallery work; a broken or blank URL shows the ALEYNA illustration fallback.
- Contact form validation works.
- WhatsApp links are present only after a valid WhatsApp number is configured.
- Product inquiry message contains the correct product name and canonical product URL.
- The custom reference-image picker clearly says the customer must attach the image manually in WhatsApp; it is not an upload feature.
- No sample product is present in the production sitemap.

## 6. Google Sheets operations

- Add and update products in the `Products` sheet; use unique IDs and URL-safe slugs.
- Use only supported category IDs from the setup guide.
- Set `active=TRUE` to publish; `active=FALSE` to hide.
- Set `featured=TRUE` to feature a product.
- Set `available=FALSE` to show the unavailable status.
- `price_etb` is optional and internal only. The public Apps Script feed does not return it, and the website does not display prices.
- Use direct, public HTTPS image URLs. A regular Google Drive sharing page may not be a direct image URL.
- The Next.js catalogue fetch revalidates every five minutes, so ordinary spreadsheet edits do not require a site redeploy.

## 7. Image preparation

Use owner-supplied or properly licensed photographs. For web use, prepare reasonably compressed WebP or AVIF images where supported, use consistent product crops, and keep descriptive alt text. Product catalogue images are intentionally loaded from validated HTTPS URLs with native lazy loading and an error fallback because the sheet may contain multiple approved image hosts. Locally configured assets continue to use `next/image`. Do not add a wildcard image-host allowlist just to make a single URL work.

## 8. Troubleshooting

| Symptom | Check |
|---|---|
| Catalogue shows sample products | Verify `GOOGLE_SHEETS_WEB_APP_URL`, Apps Script `/exec` JSON, active flags, category IDs and server logs. |
| Product is missing | Confirm `active=TRUE`, required English name, valid slug, supported category ID, and that the category is active. |
| Changes are delayed | Allow the five-minute catalogue revalidation window, then refresh. |
| Product photo is an illustration | Confirm a direct, publicly readable HTTPS image URL and correct image content type. |
| Product inquiry opens Contact instead of WhatsApp | Add a confirmed WhatsApp number to `whatsappE164` and redeploy. |
| Phone call link is absent | Add a confirmed international phone number to `phoneE164` and redeploy. |
| Sitemap uses the wrong domain | Set `NEXT_PUBLIC_SITE_URL` to the canonical HTTPS domain and redeploy. |
| Build fails on Netlify | Inspect the exact build error, Node version, dependency install log, environment-variable scopes and Git branch. |

## 9. Release gate

Do not call the site production-ready until the exact repository has passed typecheck, lint, unit tests, i18n checks and a production build, followed by responsive browser testing on desktop, tablet and mobile. The report in `PHASE_6_AUDIT_REPORT.md` separates checks performed in this environment from checks that still require the owner's full checkout or accounts.
