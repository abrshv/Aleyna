# ALEYNA Made to Order — final correction

This fixes the previous incorrect patch. **Do not run** the older
`apply-made-to-order-section-update.mjs` script again. That older script moved
`CustomSection` and renamed its eyebrow; it did not move the actual design
catalogue section.

## What this patch does

- Moves `FurnitureDesignsPreview` (the actual **MADE TO ORDER** catalogue)
  immediately after `FeaturedProducts`.
- Keeps `CustomSection` as the separate **Custom Made** inquiry section,
  after `BrandIntro`.
- Restores `custom.eyebrow` to `Custom Made` in `src/locales/en.ts` if the
  older faulty patch had changed it to `Made to Order`.
- Preserves the existing components, props, design data, images, links,
  navigation, hero, and other homepage content.
- Does not change spacing, colors, or brand styling.

## Install

1. Extract this ZIP into the project root (the folder containing `package.json`).
2. Run:

   ```bash
   node scripts/apply-made-to-order-final-fix.mjs
   ```

3. The script reports the detected/corrected section order and creates backups
   under `.aleyna-backups/made-to-order-final-fix/`.
4. Test locally:

   ```bash
   npm run dev
   ```

   Check `/en`, `/am`, and `/ti`.
5. Then run the project's checks and push the changes to GitHub to deploy on Netlify.

## Roll back

```bash
node scripts/rollback-made-to-order-final-fix.mjs
```

The script is safe to run more than once. It only reports that no changes are
needed when it verifies the actual requested order in the current file.
