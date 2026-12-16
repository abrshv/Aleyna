# ALEYNA local setup

This ZIP contains the full website source project. It includes the localized logo update for local review. These changes are only in this ZIP and have not been pushed to the GitHub `master` branch.

## Requirements

- Node.js 20.9 or newer (Node.js 22 is recommended)
- npm

## Run locally

1. Extract the ZIP to a folder.
2. Open a terminal in the extracted project folder.
3. Install the locked dependencies:

   ```bash
   npm ci
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open `http://localhost:3000`. The root route redirects to English.

Test each language:

- `http://localhost:3000/en`
- `http://localhost:3000/am`
- `http://localhost:3000/ti`

## Logo behavior

The header uses the supplied white emblem on a red background. The footer uses the supplied red emblem on a black background. The brand name and subtitle are read from the active locale dictionary:

| Language | Brand name | Subtitle |
|---|---|---|
| English | ALEYNA | Turkish Furniture |
| Amharic | አለይና | የቱርክ የቤት ዕቃ |
| Tigrinya | ኣልይና | ቱርካዊ ኣቑሑት ገዛ |

To change the logo wording, edit the `brand` entry in `src/locales/en.ts`, `src/locales/am.ts` or `src/locales/ti.ts`.

## Optional environment setup

The project includes `.env.example`. Copy it to `.env.local` if you want to connect the Google Sheets catalogue feed:

```env
GOOGLE_SHEETS_WEB_APP_URL=YOUR_APPS_SCRIPT_WEB_APP_URL
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Keep the Apps Script URL server-side. Do not rename it with a `NEXT_PUBLIC_` prefix. If the feed is not configured, the app can use its existing fallback behavior.

## Checks

Run these commands from the project root:

```bash
npm run typecheck
npm run lint
npm test
npm run i18n:check
npm run build
```

The TypeScript configuration excludes `examples/` so the standalone integration example does not block the production build.

This ZIP was checked for archive integrity, TypeScript/TSX syntax, SVG validity, localized logo strings and header/footer wiring. A full Next.js production build was not run in the packaging environment because dependency installation did not complete there. Run the checks above on your computer after `npm ci`.
