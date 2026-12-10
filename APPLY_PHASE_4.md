# Historical Phase 4 application note

This file is retained for Phase 4 history. This ZIP contains a combined Phase 4 + Phase 5 overlay. For the current install instructions, follow `APPLY_PHASE_5.md`.

# Applying Phase 4 to the existing ALEYNA repository

This is an overlay, not a new standalone Next.js project.

1. Keep a backup of your existing repo.
2. Copy everything inside the `overlay/` directory to the repository root.
3. Replace same-path files when prompted; do not delete unrelated repository files.
4. Install or retain dependencies from the original `package.json`.
5. Add `GOOGLE_SHEETS_WEB_APP_URL` to `.env.local` only after you deploy the Apps Script endpoint.
6. Run `npm run typecheck`, `npm run lint`, `npm test`, and `npm run build`.
7. Complete the setup steps in `GOOGLE_SHEETS_SETUP.md`.

For the precise list of replaced and added files, see `README_PHASE_4.md`.

> **Historical note:** This document describes the Phase 4-only overlay. The combined current package is installed using `APPLY_PHASE_6.md`. Do not follow this file as the latest installation sequence.
