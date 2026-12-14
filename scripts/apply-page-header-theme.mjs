#!/usr/bin/env node
/**
 * Applies the ALEYNA shared page-header theme to an existing Next.js project.
 * Safe/idempotent: backs up edited files and adds one data attribute to the
 * shared PageHeader root. Does not touch the red global navigation or Hero.
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const root = process.cwd();
const componentPath = path.join(root, 'src/components/ui/PageHeader.tsx');
const cssPath = path.join(root, 'src/app/globals.css');
const imageSource = path.join(root, 'assets/page-header-bg.webp');
const imageTarget = path.join(root, 'public/images/page-header-bg.webp');
const cssPatchPath = path.join(root, 'styles/page-header-theme.css');
const marker = 'ALEYNA_SHARED_PAGE_HEADER_THEME_V1';

function fail(message) {
  console.error(`\nALEYNA page-header update failed: ${message}\n`);
  process.exit(1);
}

for (const [file, label] of [
  [componentPath, 'src/components/ui/PageHeader.tsx'],
  [cssPath, 'src/app/globals.css'],
  [cssPatchPath, 'styles/page-header-theme.css (from this ZIP)'],
  [imageSource, 'assets/page-header-bg.webp (from this ZIP)'],
]) {
  if (!fs.existsSync(file)) fail(`Missing ${label}. Extract the ZIP into the project root and check the project structure.`);
}

let component = fs.readFileSync(componentPath, 'utf8');
let globalCss = fs.readFileSync(cssPath, 'utf8');
const themeCss = fs.readFileSync(cssPatchPath, 'utf8');

// Locate the first real wrapper element returned by the shared PageHeader.
if (!component.includes('data-aleyna-page-header')) {
  const returnMatch = /\breturn\s*(?:\(\s*)?/m.exec(component);
  if (!returnMatch) fail('Could not find the PageHeader return statement. No project files were changed.');
  const from = returnMatch.index + returnMatch[0].length;
  const remainder = component.slice(from);
  const tagMatch = /<(div|section|header)\b/.exec(remainder);
  if (!tagMatch) fail('Could not identify the root div/section/header in PageHeader.tsx. No project files were changed.');
  const tagStart = from + tagMatch.index;

  // Find the end of the opening JSX tag, respecting quoted strings and braces.
  let quote = null;
  let braceDepth = 0;
  let tagEnd = -1;
  for (let i = tagStart; i < component.length; i++) {
    const ch = component[i];
    if (quote) {
      if (ch === quote && component[i - 1] !== '\\') quote = null;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === '`') { quote = ch; continue; }
    if (ch === '{') { braceDepth++; continue; }
    if (ch === '}') { braceDepth = Math.max(0, braceDepth - 1); continue; }
    if (ch === '>' && braceDepth === 0) { tagEnd = i; break; }
  }
  if (tagEnd < 0) fail('Could not find the end of the PageHeader root opening tag. No project files were changed.');
  component = component.slice(0, tagEnd) + ' data-aleyna-page-header' + component.slice(tagEnd);
}

// Append CSS once. If already installed, leave it intact and still ensure the
// shared component has the required attribute.
if (!globalCss.includes(marker)) {
  const markedCss = `\n\n/* ${marker} */\n${themeCss}\n`;
  globalCss += markedCss;
}

// Back up original files before writing.
const backupDir = path.join(root, '.aleyna-backups', `page-header-theme-${new Date().toISOString().replace(/[:.]/g, '-')}`);
fs.mkdirSync(backupDir, { recursive: true });
fs.copyFileSync(componentPath, path.join(backupDir, 'PageHeader.tsx.bak'));
fs.copyFileSync(cssPath, path.join(backupDir, 'globals.css.bak'));

// Ensure destination folders and copy the supplied texture.
fs.mkdirSync(path.dirname(imageTarget), { recursive: true });
const existingImageBackup = path.join(backupDir, 'previous-page-header-bg.webp.bak');
const imageExisted = fs.existsSync(imageTarget);
if (imageExisted) fs.copyFileSync(imageTarget, existingImageBackup);
fs.copyFileSync(imageSource, imageTarget);
fs.writeFileSync(path.join(backupDir, 'image-state.json'), JSON.stringify({ existed: imageExisted }, null, 2));
fs.writeFileSync(componentPath, component, 'utf8');
fs.writeFileSync(cssPath, globalCss, 'utf8');

const digest = crypto.createHash('sha256').update(fs.readFileSync(imageTarget)).digest('hex');
console.log('ALEYNA page header updated successfully.');
console.log('- Shared PageHeader now carries data-aleyna-page-header.');
console.log('- Navy texture copied to public/images/page-header-bg.webp.');
console.log('- White page-header text styles added to src/app/globals.css.');
console.log('- Red site navigation and homepage Hero were not modified.');
console.log(`- Backup saved in: ${path.relative(root, backupDir)}`);
console.log(`- Background image SHA-256: ${digest}`);
