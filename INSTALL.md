# Install the ALEYNA Furniture Designs update

1. Back up or commit your current ALEYNA project.
2. Extract the ZIP directly into the existing ALEYNA project root, merging the `src` and `scripts` folders. Do not extract it into a nested folder inside the project.
3. Open a terminal in the project root and run:

   ```bash
   node scripts/apply-furniture-designs.mjs
   ```

4. Run the project checks:

   ```bash
   npm run typecheck
   npm run lint
   npm test
   npm run i18n:check
   npm run build
   ```

5. Start locally with `npm run dev` and inspect:
   - `/en/furniture-designs`
   - `/en/furniture-designs/modular-sofa-a01`
   - `/am/furniture-designs`
   - `/ti/furniture-designs`

6. Once approved, commit and deploy through the existing Netlify setup.

## Integration script safety

The script checks that the expected current `Header.tsx`, `Footer.tsx`, and localized homepage files exist. It inserts the navigation label/link and the homepage preview once. It is safe to run again; already-applied changes are skipped. If the source differs from the expected ALEYNA version, the script stops rather than overwriting an unfamiliar file.

## WhatsApp setup

The request form uses `whatsappHref()` from `src/config/business.ts`. The current repository's business WhatsApp value is blank, so the form will show a visible fallback message and contact-page link until ALEYNA supplies and configures its actual WhatsApp number. No number is invented by this patch.
