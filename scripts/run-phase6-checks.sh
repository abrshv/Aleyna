#!/usr/bin/env bash
set -euo pipefail

echo 'ALEYNA Phase 6: release checks'
node ./scripts/phase6-preflight.mjs
npm run typecheck
npm run lint
npm test
npm run i18n:check
npm run build

echo 'All configured release commands passed.'
