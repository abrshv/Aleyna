import { readFile, writeFile, copyFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const updates = [
  {
    path: 'src/components/ui/PageHeader.tsx',
    old: 'border-b border-stone bg-white',
    next: 'border-b border-stone bg-ivory',
    label: 'Shared page headers',
  },
  {
    path: 'src/components/home/ValueStrip.tsx',
    old: 'border-y border-stone bg-white',
    next: 'border-y border-stone bg-ivory',
    label: 'Homepage value strip',
  },
  {
    path: 'src/components/home/FeaturedProducts.tsx',
    old: 'bg-white py-20 lg:py-28',
    next: 'bg-ivory py-20 lg:py-28',
    label: 'Homepage featured products section',
  },
  {
    path: 'src/components/home/CustomSection.tsx',
    old: '<section className="bg-white">',
    next: '<section className="bg-ivory">',
    label: 'Homepage custom-made section',
  },
  {
    path: 'src/app/[locale]/furniture-designs/page.tsx',
    old: 'bg-white/55 py-14 sm:py-20',
    next: 'bg-ivory py-14 sm:py-20',
    label: 'Furniture Designs page intro background',
  },
];

const cssPath = resolve(process.cwd(), 'src/app/globals.css');
let css;
try {
  css = await readFile(cssPath, 'utf8');
} catch (error) {
  console.error('Could not read src/app/globals.css. Run this script from the ALEYNA project root.');
  console.error(error.message);
  process.exit(1);
}

if (!/--color-ivory\s*:\s*#f8f6f2\s*;/i.test(css)) {
  throw new Error('Expected --color-ivory: #f8f6f2 in src/app/globals.css. No files were changed.');
}
if (!/body\s*\{[^}]*background:\s*var\(--color-ivory\)/s.test(css)) {
  throw new Error('The global body background is not set to --color-ivory. No files were changed.');
}

const prepared = [];
for (const item of updates) {
  const filePath = resolve(process.cwd(), item.path);
  let content;
  try {
    content = await readFile(filePath, 'utf8');
  } catch (error) {
    console.error(`Could not read ${item.path}. Make sure this ZIP is extracted into the ALEYNA project root.`);
    console.error(error.message);
    process.exit(1);
  }

  if (content.includes(item.next)) {
    prepared.push({ ...item, filePath, content, changed: false });
    continue;
  }

  const occurrences = content.split(item.old).length - 1;
  if (occurrences !== 1) {
    throw new Error(
      `${item.path}: expected exactly one matching background class, found ${occurrences}. No files were changed. ` +
      'Your local source may differ from the repository version this patch targets.'
    );
  }

  prepared.push({
    ...item,
    filePath,
    content: content.replace(item.old, item.next),
    changed: true,
  });
}

// Validate all target files first; then back them up and apply atomically per file.
for (const item of prepared) {
  if (item.changed) {
    const backupPath = `${item.filePath}.before-warm-white-update.bak`;
    try {
      await readFile(backupPath);
    } catch {
      await copyFile(item.filePath, backupPath);
    }
  }
}
for (const item of prepared) {
  if (item.changed) await writeFile(item.filePath, item.content, 'utf8');
}

console.log('ALEYNA warm-white page background update complete.');
for (const item of prepared) {
  console.log(`${item.changed ? 'UPDATED' : 'ALREADY UPDATED'}  ${item.path}  (${item.label})`);
}
console.log('Global background remains #F8F6F2 through --color-ivory.');
console.log('Red branding, logo, hero/video, content, spacing, product cards and form surfaces were not changed.');
console.log('Backups were created beside changed files with the suffix .before-warm-white-update.bak');
