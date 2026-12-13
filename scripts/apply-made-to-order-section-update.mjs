import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const pagePath = path.join(root, 'src/app/[locale]/page.tsx');
const englishPath = path.join(root, 'src/locales/en.ts');
const backupDir = path.join(root, '.aleyna-backups', 'made-to-order-section-update');

for (const file of [pagePath, englishPath]) {
  if (!fs.existsSync(file)) {
    console.error(`Cannot find ${path.relative(root, file)}. Run this script from your ALEYNA project root.`);
    process.exit(1);
  }
}

let page = fs.readFileSync(pagePath, 'utf8');
let english = fs.readFileSync(englishPath, 'utf8');

const currentOrder = `      <FeaturedProducts locale={locale} dict={dict} />\n      <BrandIntro locale={locale} dict={dict} />\n      <CustomSection locale={locale} dict={dict} />`;
const desiredOrder = `      <FeaturedProducts locale={locale} dict={dict} />\n      <CustomSection locale={locale} dict={dict} />\n      <BrandIntro locale={locale} dict={dict} />`;

const oldEyebrow = 'eyebrow: "Custom Made", title: "Have a piece in mind?",';
const newEyebrow = 'eyebrow: "Made to Order", title: "Have a piece in mind?",';

const orderAlreadyUpdated = page.includes(desiredOrder);
const eyebrowAlreadyUpdated = english.includes(newEyebrow);
if (orderAlreadyUpdated && eyebrowAlreadyUpdated) {
  console.log('ALEYNA update is already applied. No files changed.');
  process.exit(0);
}

if (!orderAlreadyUpdated && !page.includes(currentOrder)) {
  console.error('Could not find the expected FeaturedProducts → BrandIntro → CustomSection sequence in src/app/[locale]/page.tsx. No changes were made.');
  process.exit(1);
}
if (!eyebrowAlreadyUpdated && !english.includes(oldEyebrow)) {
  console.error('Could not find the expected English Custom Made eyebrow in src/locales/en.ts. No changes were made.');
  process.exit(1);
}

fs.mkdirSync(backupDir, { recursive: true });
for (const [source, name] of [[pagePath, 'page.tsx'], [englishPath, 'en.ts']]) {
  const backup = path.join(backupDir, name);
  if (!fs.existsSync(backup)) fs.copyFileSync(source, backup);
}

if (!orderAlreadyUpdated) page = page.replace(currentOrder, desiredOrder);
if (!eyebrowAlreadyUpdated) english = english.replace(oldEyebrow, newEyebrow);

fs.writeFileSync(pagePath, page);
fs.writeFileSync(englishPath, english);

console.log('Applied ALEYNA Made to Order section update:');
console.log('- Moved the existing full CustomSection directly after FeaturedProducts.');
console.log('- Changed its English eyebrow from “Custom Made” to “Made to Order”.');
console.log('- Kept BrandIntro after the Made to Order section.');
console.log('- No changes were made inside FeaturedProducts or to the ALEYNA brand header/hero.');
console.log(`Backups saved in ${path.relative(root, backupDir)}.`);
