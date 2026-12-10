import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const failures = [];
const warnings = [];
const pass = (message) => console.log(`PASS  ${message}`);
const warn = (message) => { warnings.push(message); console.log(`WARN  ${message}`); };
const fail = (message) => { failures.push(message); console.log(`FAIL  ${message}`); };
const exists = (relative) => fs.existsSync(path.join(root, relative));
const read = (relative) => fs.readFileSync(path.join(root, relative), "utf8");

const required = [
  "package.json",
  "src/app/[locale]/layout.tsx",
  "src/app/[locale]/page.tsx",
  "src/app/[locale]/collections/page.tsx",
  "src/app/[locale]/collections/[slug]/page.tsx",
  "src/app/[locale]/about/page.tsx",
  "src/app/[locale]/custom-made/page.tsx",
  "src/app/[locale]/contact/page.tsx",
  "src/app/sitemap.ts",
  "src/app/robots.ts",
  "src/lib/sheets/catalogue.ts",
  "src/lib/sheets/normalize.ts",
  "src/config/business.ts",
  "GOOGLE_SHEETS_SETUP.md",
  "BUSINESS_CONFIGURATION.md",
];

console.log("ALEYNA Phase 6 release preflight\n");
for (const file of required) {
  exists(file) ? pass(`Required file: ${file}`) : fail(`Missing required file: ${file}`);
}

if (exists("package.json")) {
  const pkg = JSON.parse(read("package.json"));
  for (const script of ["typecheck", "lint", "test", "i18n:check", "build"]) {
    if (pkg.scripts?.[script]) pass(`npm script exists: ${script}`);
    else fail(`Missing npm script: ${script}`);
  }
} 

if (exists(".gitignore")) {
  const gitignore = read(".gitignore");
  if (/\.env\*?\.local|\.env\.local/.test(gitignore)) pass("Local environment files are ignored by Git");
  else fail(".gitignore should ignore .env.local / .env*.local");
} else {
  fail(".gitignore is missing");
}

if (exists(".env.example")) {
  const sampleEnv = read(".env.example");
  if (/^GOOGLE_SHEETS_WEB_APP_URL=/m.test(sampleEnv)) pass("Server-side Sheets variable is documented in .env.example");
  else fail(".env.example is missing GOOGLE_SHEETS_WEB_APP_URL");
  if (/NEXT_PUBLIC_GOOGLE_SHEETS_WEB_APP_URL/.test(sampleEnv)) fail("Sheets endpoint must not use a NEXT_PUBLIC_ variable");
} else {
  warn(".env.example is missing; use the variables in GOOGLE_SHEETS_SETUP.md");
}

if (exists("src/lib/sheets/catalogue.ts")) {
  const reader = read("src/lib/sheets/catalogue.ts");
  if (reader.includes("process.env.GOOGLE_SHEETS_WEB_APP_URL")) pass("Sheets endpoint is read in the server-side data layer");
  else fail("Server-side Sheets endpoint reference was not found");
  if (!/^\s*["']use client["']/m.test(reader)) pass("Sheets data layer is not marked as a client module");
  else fail("Sheets data layer must not be a client module");
}

if (exists("src/lib/sheets/normalize.ts")) {
  const normalizer = read("src/lib/sheets/normalize.ts");
  if (/url\.protocol\s*!==\s*["']https:["']/.test(normalizer)) pass("Spreadsheet image URLs require HTTPS");
  else warn("Confirm that spreadsheet image URLs are restricted to HTTPS");
}

if (exists("src/config/business.ts")) {
  const business = read("src/config/business.ts");
  if (/whatsappE164:\s*["']["']/.test(business)) warn("WhatsApp number is still an empty placeholder; WhatsApp inquiry links will not send to the business");
  if (/phoneE164:\s*["']["']/.test(business)) warn("Business phone number is still an empty placeholder");
  if (/streetAddress:\s*["']["']/.test(business)) warn("Exact showroom street address is not configured");
  if (/mapsUrl:\s*["']["']/.test(business)) warn("Google Maps URL is not configured");
  if (/openingHours:\s*["']["']/.test(business)) warn("Opening hours are not configured");
}

if (exists(".env.local")) {
  const localEnv = read(".env.local");
  if (/^GOOGLE_SHEETS_WEB_APP_URL=https:\/\//m.test(localEnv)) pass("Local Sheets endpoint is configured (value not displayed)");
  else warn(".env.local does not contain a non-empty HTTPS Sheets endpoint");
  if (/^NEXT_PUBLIC_SITE_URL=https:\/\//m.test(localEnv)) pass("Local canonical site URL is configured");
  else warn(".env.local does not contain NEXT_PUBLIC_SITE_URL");
} else {
  warn(".env.local was not found; configure it locally and never commit it");
}

if (failures.length) {
  console.error(`\nPreflight failed: ${failures.length} failure(s), ${warnings.length} warning(s).`);
  process.exitCode = 1;
} else {
  console.log(`\nPreflight passed: ${warnings.length} warning(s). Warnings may still be launch blockers; review them before production.`);
}
