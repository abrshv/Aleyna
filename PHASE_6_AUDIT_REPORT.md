# ALEYNA Phase 6 Audit Report

**Audit date:** 10 December 2026  
**Target:** `https://aleyna3.netlify.app` and public repository `https://github.com/abrshv/Aleyna`  
**Result:** Partial verification; production certification is blocked by missing local full-repository build and unconfigured contact details.

## 1. Checks and results

| Area | Result | Evidence / limitation |
|---|---|---|
| Public GitHub source and documentation | Reviewed | README, project brief, handoff, business configuration and Google Sheets setup were inspected. |
| English homepage | Reachable | Home title, hero, collections and product teaser visible in page extraction. |
| Amharic and Tigrinya homepages | Reachable | Localized navigation and page text visible. |
| Collections in all three languages | Reachable | Localized headings, category links, search/sort controls and the active sofa listing visible. |
| English product detail | Reachable | Product name, 45,000 ETB price, description, material, color, dimensions and availability visible. |
| About / Custom Made / Contact in all three languages | Reachable | Each localized route opened and presented page headings/content. |
| Google Sheets endpoint | Owner-tested | Owner previously supplied `success:true` JSON with one active sofa and active category. This report did not re-fetch their private deployment URL. |
| Phone and WhatsApp | Launch blocker | Current live site displays “Coming soon” for both. Links cannot be end-to-end tested until owner values are configured. |
| Sitemap / robots | Added to overlay | `/sitemap.xml` and `/robots.txt` must be confirmed after merge and deployment. |
| Metadata | Existing support documented | Repository handoff describes canonical, hreflang and Open Graph generation; post-overlay verification is still required. |
| TypeScript full typecheck | Not run | Full repository checkout and dependency tree were not present in the execution workspace. |
| ESLint | Not run | Same limitation. |
| Vitest suite | Not run | Same limitation. |
| i18n completeness | Not run | Same limitation; use `npm run i18n:check`. |
| Next.js production build | Not run | Same limitation; must run from exact repository root after merging overlay. |
| Desktop/tablet/mobile visual QA | Not run | No full browser automation run was available. Page-route content checks are not a substitute. |
| Accessibility audit | Partial source review | Added visible focus styles to Phase 5 controls and existing form labels/validation were reviewed. Full keyboard and screen-reader testing remains. |
| Performance / Core Web Vitals | Not measured | No Lighthouse/WebPageTest report was available. Remote catalogue images currently use native image loading by design to support owner-managed arbitrary HTTPS hosts; optimize uploaded source photos and assess CDN delivery. |
| Security | Partial static review | The Apps Script has `doGet` only and a field whitelist; Sheets URL is server-side; HTTPS image URL normalization exists. Added phone-number validation and response headers. No automated penetration test or dependency audit was run. |

## 2. Findings that must be addressed before launch

1. **Business contact details:** populate and test the correct phone and WhatsApp numbers. The production website still shows “Coming soon”.
2. **Production environment:** verify Netlify has `GOOGLE_SHEETS_WEB_APP_URL` with Builds and Functions scope, and `NEXT_PUBLIC_SITE_URL` with Builds scope.
3. **Product content:** remove demonstration data, verify all prices/availability/translations and add licensed or owner-provided direct HTTPS images.
4. **Native translation review:** Amharic and Tigrinya copy is identified in the repository as machine-assisted draft text and needs a native speaker's review.
5. **Build certification:** run every required command in the actual repository and save the successful Netlify build log.
6. **Responsive and accessibility QA:** inspect desktop, tablet and mobile widths, keyboard-only navigation, visible focus, form errors and screen-reader labels.

## 3. Improvements included in the Phase 6 overlay

- Dynamic multilingual sitemap using active categories and non-sample products.
- Robots metadata route pointing to the sitemap.
- Conservative security response headers.
- International contact number validation before link generation.
- Visible focus indicators for the Phase 5 search/sort controls, product gallery and form inputs.
- Preflight script that verifies required project files, scripts, environment variable names, .gitignore and known business placeholders without printing secret values.
- Windows PowerShell and macOS/Linux shell scripts to run the configured release checks.
- Updated deployment and business configuration guides.

## 4. Release command sequence

```bash
node scripts/phase6-preflight.mjs
npm run typecheck
npm run lint
npm test
npm run i18n:check
npm run build
```

A non-zero exit code is a release failure. Do not deploy until fixed.

## 5. Certification statement

This report is intentionally not a “production passed” certificate. It records what was actually inspected and identifies what could not be run without the complete checkout. The website should be called production-ready only after the local release commands pass and the live responsive, contact, image and multilingual checks are completed.
