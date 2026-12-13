import { readFile, writeFile, copyFile, readdir } from 'node:fs/promises';
import { resolve, join, extname } from 'node:path';

const root = process.cwd();
const backupSuffix = '.before-white-background-copy-rollback.bak';
const changes = [];

async function readRequired(relativePath) {
  try {
    return await readFile(resolve(root, relativePath), 'utf8');
  } catch (error) {
    throw new Error(`Cannot read ${relativePath}. Extract this ZIP into the ALEYNA project root. ${error.message}`);
  }
}

function replaceOptional(content, oldText, newText, file, label) {
  const count = content.split(oldText).length - 1;
  if (count === 0) return { content, changed: false };
  if (count !== 1) {
    throw new Error(`${file}: expected one occurrence for ${label}, found ${count}. No files have been changed.`);
  }
  return { content: content.replace(oldText, newText), changed: true };
}

// Read and prepare every requested file before writing any changes.
const prepared = new Map();

// 1) Make the site-wide ivory background token pure white.
{
  const file = 'src/app/globals.css';
  let content = await readRequired(file);
  const whiteToken = /(--color-ivory\s*:\s*)#(?:f8f6f2|fff(?:fff)?)\s*;/i;
  if (whiteToken.test(content)) {
    const next = content.replace(whiteToken, '$1#ffffff;');
    if (next !== content) {
      content = next;
      changes.push(`${file}: --color-ivory -> #ffffff`);
    }
  } else if (!/--color-ivory\s*:\s*#ffffff\s*;/i.test(content)) {
    throw new Error(`${file}: could not find the expected --color-ivory token. No files have been changed.`);
  }
  prepared.set(file, content);
}

// Also replace exact occurrences of the reference off-white in source files,
// while leaving photographs, binary assets, and dependencies untouched.
async function walk(dir) {
  let entries;
  try { entries = await readdir(dir, { withFileTypes: true }); }
  catch { return []; }
  const files = [];
  for (const entry of entries) {
    if (entry.name === 'node_modules' || entry.name === '.next' || entry.name === '.git') continue;
    const full = join(dir, entry.name);
    if (entry.isDirectory()) files.push(...await walk(full));
    else if (/\.(css|tsx?|jsx?|json)$/.test(extname(entry.name))) files.push(full);
  }
  return files;
}

const srcRoot = resolve(root, 'src');
for (const absolutePath of await walk(srcRoot)) {
  const relativePath = absolutePath.slice(root.length + 1).replaceAll('\\', '/');
  let content = prepared.has(relativePath) ? prepared.get(relativePath) : await readFile(absolutePath, 'utf8');
  const updated = content.replace(/#f8f6f2/gi, '#ffffff');
  if (updated !== content) {
    prepared.set(relativePath, updated);
    changes.push(`${relativePath}: exact #F8F6F2 color -> #FFFFFF`);
  }
}

// 2) Restore the original Collections subtitle and remove the added Featured descriptions.
const localeEdits = [
  {
    file: 'src/locales/en.ts',
    oldCollection: 'subtitle: "Explore furniture for living rooms, bedrooms, dining areas, wardrobes and more. Browse by room or furniture type to discover pieces that complement your space and personal style.", explore: "Explore", viewAll: "View all collections",',
    originalCollection: 'subtitle: "Browse by room or by type of furniture.", explore: "Explore", viewAll: "View all collections",',
    featuredDescription: '    subtitle: "Discover selected pieces from the ALEYNA collection. Explore their designs, details and available options to find furniture that feels right for your home.",\n',
  },
  {
    file: 'src/locales/am.ts',
    oldCollection: 'subtitle: "ለሳሎን፣ ለመኝታ ቤት፣ ለመመገቢያ ክፍል፣ ለቁም ሳጥኖችና ለሌሎችም ቦታዎች የሚሆኑ የቤት ዕቃዎችን ያስሱ። ከክፍል ወይም ከዕቃው ዓይነት በመነሳት ከቦታዎና ከግል ዘይቤዎ ጋር የሚስማሙ ዕቃዎችን ያግኙ።", explore: "ይመልከቱ", viewAll: "ሁሉንም ስብስቦች ይመልከቱ",',
    originalCollection: 'subtitle: "በክፍል ወይም በየዓይነቱ ያስሱ።", explore: "ይመልከቱ", viewAll: "ሁሉንም ስብስቦች ይመልከቱ",',
    featuredDescription: '    subtitle: "ከALEYNA ስብስብ የተመረጡ የቤት ዕቃዎችን ያግኙ። ለቤትዎ የሚስማማውን ዕቃ ለማግኘት ዲዛይናቸውን፣ ዝርዝራቸውንና ያሉ አማራጮችን ይመርምሩ።",\n',
  },
  {
    file: 'src/locales/ti.ts',
    oldCollection: 'subtitle: "ንሳሎን፣ ክፍሊ ድቃስ፣ ክፍሊ መግቢ፣ ቁም ሳጥናትን ካልኦትን ዝኸውን ኣቑሑት ገዛ ርአዩ። ካብ ክፍሊ ወይ ካብ ዓይነት ኣቑሑት ተበጊስኩም፣ ምስ ቦታኹምን ውልቃዊ ዘይቤኹምን ዝሰማማዕ ኣቑሑት ምረጹ።", explore: "ርአዩ", viewAll: "ኩሎም ክምችታት ርአዩ",',
    originalCollection: 'subtitle: "ብክፍሊ ወይ ብዓይነት ርአዩ።", explore: "ርአዩ", viewAll: "ኩሎም ክምችታት ርአዩ",',
    featuredDescription: '    subtitle: "ካብ ክምችታት ኣለይና ዝተመረጹ ኣቑሑት ገዛ ርአዩ። ንገዛኹም ዝምጥን ኣቑሑት ንምርካብ፣ ዲዛይኖም፣ ዝርዝሮምን ዘለዉ ኣማራጺታትን መርምሩ።",\n',
  },
];

for (const item of localeEdits) {
  let content = prepared.has(item.file) ? prepared.get(item.file) : await readRequired(item.file);
  const before = content;
  const restored = replaceOptional(content, item.oldCollection, item.originalCollection, item.file, 'Collections description rollback');
  content = restored.content;
  if (restored.changed) changes.push(`${item.file}: restored original short Collections subtitle`);

  if (content.includes(item.featuredDescription)) {
    content = content.replace(item.featuredDescription, '');
    changes.push(`${item.file}: removed added Featured description`);
  }
  // Some formatters may put the property on the same line as the title.
  const featuredSentence = item.file.endsWith('/en.ts')
    ? 'Discover selected pieces from the ALEYNA collection. Explore their designs, details and available options to find furniture that feels right for your home.'
    : item.file.endsWith('/am.ts')
      ? 'ከALEYNA ስብስብ የተመረጡ የቤት ዕቃዎችን ያግኙ። ለቤትዎ የሚስማማውን ዕቃ ለማግኘት ዲዛይናቸውን፣ ዝርዝራቸውንና ያሉ አማራጮችን ይመርምሩ።'
      : 'ካብ ክምችታት ኣለይና ዝተመረጹ ኣቑሑት ገዛ ርአዩ። ንገዛኹም ዝምጥን ኣቑሑት ንምርካብ፣ ዲዛይኖም፣ ዝርዝሮምን ዘለዉ ኣማራጺታትን መርምሩ።';
  const sameLinePattern = new RegExp(`\\s*subtitle: "${featuredSentence.replace(/[.*+?^${}()|[\\]\\]/g, '\\$&')}",?`, 'g');
  const cleaned = content.replace(sameLinePattern, '');
  if (cleaned !== content) changes.push(`${item.file}: removed inline Featured description`);
  content = cleaned;

  // If neither the extended nor restored subtitle appears, fail instead of silently altering unrelated copy.
  if (!content.includes(item.originalCollection)) {
    throw new Error(`${item.file}: the original Collections subtitle could not be confirmed after rollback. No files have been changed.`);
  }
  if (content !== before) prepared.set(item.file, content);
}

// 3) Remove the Featured subtitle binding added by the previous text update.
{
  const file = 'src/components/home/FeaturedProducts.tsx';
  let content = prepared.has(file) ? prepared.get(file) : await readRequired(file);
  const updated = replaceOptional(
    content,
    '<SectionHeading eyebrow={f.eyebrow} title={f.title} subtitle={f.subtitle} />',
    '<SectionHeading eyebrow={f.eyebrow} title={f.title} />',
    file,
    'Featured subtitle component binding',
  );
  if (updated.changed) changes.push(`${file}: removed Featured subtitle rendering`);
  prepared.set(file, updated.content);
}

// Create backups for changed files, then write all prepared content.
for (const [relativePath, content] of prepared) {
  const filePath = resolve(root, relativePath);
  const current = await readFile(filePath, 'utf8');
  if (current === content) continue;
  const backupPath = `${filePath}${backupSuffix}`;
  try { await readFile(backupPath); }
  catch { await copyFile(filePath, backupPath); }
}
for (const [relativePath, content] of prepared) {
  const filePath = resolve(root, relativePath);
  const current = await readFile(filePath, 'utf8');
  if (current !== content) await writeFile(filePath, content, 'utf8');
}

console.log('ALEYNA update complete.');
console.log('Page background token is now pure white (#FFFFFF).');
console.log('Added Collections and Featured description text has been removed/restored.');
console.log('The previous homepage section-spacing update has NOT been removed.');
console.log('Red navigation, logo, TIMELESS LIVING styling, video and business content were not changed.');
if (changes.length) console.log('\nChanges:\n' + changes.map((item) => `- ${item}`).join('\n'));
else console.log('All requested changes were already present.');
console.log(`Backups use the suffix ${backupSuffix}`);
