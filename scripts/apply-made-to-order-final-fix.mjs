import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const pagePath = path.join(root, 'src/app/[locale]/page.tsx');
const englishPath = path.join(root, 'src/locales/en.ts');
const backupDir = path.join(root, '.aleyna-backups', 'made-to-order-final-fix');

for (const file of [pagePath, englishPath]) {
  if (!fs.existsSync(file)) {
    console.error(`Missing ${path.relative(root, file)}. Run this script from the ALEYNA project root.`);
    process.exit(1);
  }
}

let page = fs.readFileSync(pagePath, 'utf8');
let english = fs.readFileSync(englishPath, 'utf8');
const newline = page.includes('\r\n') ? '\r\n' : '\n';
const lines = page.split(/\r?\n/);

// These are the actual homepage sections. FurnitureDesignsPreview renders
// the MADE TO ORDER design catalogue. CustomSection remains the separate
// Custom Made contact/inquiry section.
const names = ['FeaturedProducts', 'FurnitureDesignsPreview', 'BrandIntro', 'CustomSection'];
const componentLine = (name) => new RegExp(`^\\s*<${name}\\b.*\\/>\\s*$`);
const found = {};

for (const name of names) {
  const hits = [];
  lines.forEach((line, index) => {
    if (componentLine(name).test(line)) hits.push({ index, line });
  });
  if (hits.length !== 1) {
    console.error(`Expected exactly one <${name} /> render in src/app/[locale]/page.tsx; found ${hits.length}. No files changed.`);
    process.exit(1);
  }
  found[name] = hits[0];
}

const collectionsHits = lines
  .map((line, index) => ({ line, index }))
  .filter(({ line }) => /^\s*<Collections\b.*\/>\s*$/.test(line));
if (collectionsHits.length !== 1) {
  console.error(`Expected exactly one <Collections /> render; found ${collectionsHits.length}. No files changed.`);
  process.exit(1);
}

const currentOrder = names
  .map((name) => found[name].index)
  .sort((a, b) => a - b)
  .map((index) => names.find((name) => found[name].index === index));
const desiredOrder = ['FeaturedProducts', 'FurnitureDesignsPreview', 'BrandIntro', 'CustomSection'];
const orderIsCorrect = desiredOrder.every((name, index) => currentOrder[index] === name);

// Restore the separate Custom Made label if the previous faulty installer
// changed it to Made to Order. This only touches custom.eyebrow in en.ts.
const wrongCustomEyebrow = /(custom\s*:\s*\{\s*eyebrow\s*:\s*)"Made to Order"/m;
const hasWrongCustomEyebrow = wrongCustomEyebrow.test(english);
const correctedEnglish = hasWrongCustomEyebrow
  ? english.replace(wrongCustomEyebrow, '$1"Custom Made"')
  : english;

if (orderIsCorrect && !hasWrongCustomEyebrow) {
  console.log('Verified: homepage order is already correct.');
  console.log('Featured pieces → MADE TO ORDER → About ALEYNA → Custom Made.');
  console.log('No changes were necessary.');
  process.exit(0);
}

// Build new JSX order using the existing component lines, preserving their
// original props and indentation. Insert after Collections so surrounding
// sections (Hero, ValueStrip, ContactCta, HomeMotion, etc.) remain untouched.
const indent = (found.FeaturedProducts.line.match(/^\s*/) || ['      '])[0];
const canonicalLines = desiredOrder.map((name) => {
  const original = found[name].line.trim();
  return `${indent}${original}`;
});

const removeIndexes = new Set(names.map((name) => found[name].index));
const nextLines = lines.filter((_, index) => !removeIndexes.has(index));
const collectionsLineIndex = nextLines.findIndex((line) => /^\s*<Collections\b.*\/>\s*$/.test(line));
if (collectionsLineIndex < 0) {
  console.error('Could not relocate the section block after Collections. No files changed.');
  process.exit(1);
}
nextLines.splice(collectionsLineIndex + 1, 0, ...canonicalLines);
const updatedPage = nextLines.join(newline);

// Validate final component order before writing anything.
const finalLines = updatedPage.split(/\r?\n/);
const finalPositions = desiredOrder.map((name) => finalLines.findIndex((line) => componentLine(name).test(line)));
if (finalPositions.some((position) => position < 0) || !finalPositions.every((position, i) => i === 0 || finalPositions[i - 1] < position)) {
  console.error('Final section-order validation failed. No files changed.');
  process.exit(1);
}

// Validate the exact relationship requested: Featured immediately precedes
// FurnitureDesignsPreview with no other homepage section between them.
const featuredIndex = finalPositions[0];
const designsIndex = finalPositions[1];
if (designsIndex !== featuredIndex + 1) {
  console.error('Validation failed: MADE TO ORDER is not immediately after Featured. No files changed.');
  process.exit(1);
}

fs.mkdirSync(backupDir, { recursive: true });
const pageBackup = path.join(backupDir, 'page.tsx');
const englishBackup = path.join(backupDir, 'en.ts');
if (!fs.existsSync(pageBackup)) fs.copyFileSync(pagePath, pageBackup);
if (!fs.existsSync(englishBackup)) fs.copyFileSync(englishPath, englishBackup);

fs.writeFileSync(pagePath, updatedPage, 'utf8');
if (hasWrongCustomEyebrow) fs.writeFileSync(englishPath, correctedEnglish, 'utf8');

console.log('SUCCESS: Corrected the actual MADE TO ORDER section placement.');
console.log('Homepage sequence:');
console.log('  Collections');
console.log('  Featured pieces');
console.log('  MADE TO ORDER (FurnitureDesignsPreview)');
console.log('  About ALEYNA');
console.log('  Custom Made (CustomSection)');
if (hasWrongCustomEyebrow) console.log('Restored custom.eyebrow to “Custom Made” in src/locales/en.ts.');
console.log('Existing component props, card data, images, links and other homepage sections were preserved.');
console.log(`Backups: ${path.relative(root, backupDir)}`);
