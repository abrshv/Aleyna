# ALEYNA Turkish Furniture — Phase 6 Release Overlay

This package combines the Phase 4 Google Sheets integration overlay, Phase 5 catalogue and inquiry improvements, and Phase 6 release-support changes. **It is an overlay for the existing ALEYNA repository, not a standalone full repository export.**

## Apply it

1. Back up or commit the current `Aleyna` project.
2. Extract the ZIP.
3. Copy the contents of this `overlay/` folder into the existing project root.
4. Replace files at matching paths when prompted.
5. Keep `.env.local`, `.git`, `node_modules` and `.next` from your working project.
6. Read `APPLY_PHASE_6.md` before running checks.

## Phase 6 additions

- `src/app/sitemap.ts`
- `src/app/robots.ts`
- Updated `next.config.ts` response headers.
- Validated business phone and WhatsApp link generation.
- Visible keyboard focus for Phase 5 form, catalogue and product gallery controls.
- `scripts/phase6-preflight.mjs`
- `scripts/run-phase6-checks.ps1` and `.sh`
- `DEPLOYMENT_GUIDE.md`
- `PHASE_6_AUDIT_REPORT.md`
- `BUSINESS_CONFIGURATION.md`
- Updated `PROJECT_BRIEF.md` and additive handoff documentation.

## Required checks

Run from the existing repository root:

```bash
node scripts/phase6-preflight.mjs
npm run typecheck
npm run lint
npm test
npm run i18n:check
npm run build
```

A full production build and responsive browser audit were not run during package preparation because the complete repository checkout was not available locally. Do not treat this package as deployed or fully certified until the release checks pass.
