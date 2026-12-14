#!/usr/bin/env node
/**
 * Applies the ALEYNA navy image background to the shared PageHeader component.
 * Copies the user's image from src/publich/image/page-header-bg.png (if present)
 * to the Next.js public asset path public/images/page-header-bg.png.
 * Safe to run repeatedly. Creates backups before editing project files.
 */
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const componentPath = path.join(root, 'src/components/ui/PageHeader.tsx');
const cssPath = path.join(root, 'src/app/globals.css');
const bundledImage = path.join(root, 'assets/page-header-bg.png');
const cssPatchPath = path.join(root, 'styles/page-header-theme.css');
const userImagePath = path.join(root, 'src/publich/image/page-header-bg.png');
const correctlyPlacedImagePath = path.join(root, 'public/images/page-header-bg.png');
const targetImagePath = correctlyPlacedImagePath;
const marker = 'ALEYNA_PAGE_HEADER_IMAGE_THEME_V2';

function fail(message) {
  console.error(`\nALEYNA page-header image update failed: ${message}\n`);
  process.exit(1);
}

for (const [p, label] of [
  [componentPath, 'src/components/ui/PageHeader.tsx'],
  [cssPath, 'src/app/globals.css'],
  [cssPatchPath, 'styles/page-header-theme.css (from this ZIP)'],
  [bundledImage, 'assets/page-header-bg.png (from this ZIP)'],
]) {
  if (!fs.existsSync(p)) fail(`Missing ${label}. Extract the ZIP into the root of the ALEYNA project.`);
}

// Prefer the exact path stated by the user, then the valid Next.js public path,
// then the image bundled in this ZIP as a safe fallback.
let imageSource = bundledImage;
let imageSourceLabel = 'bundled reference image';
if (fs.existsSync(userImagePath)) {
  imageSource = userImagePath;
  imageSourceLabel = 'src/publich/image/page-header-bg.png';
} else if (fs.existsSync(correctlyPlacedImagePath)) {
  imageSource = correctlyPlacedImagePath;
  imageSourceLabel = 'existing public/images/page-header-bg.png';
}

let component = fs.readFileSync(componentPath, 'utf8');
let globalCss = fs.readFileSync(cssPath, 'utf8');
const themeCss = fs.readFileSync(cssPatchPath, 'utf8');

// Add a stable attribute to the shared page-title component. Do not touch the
// SiteHeader or Hero component, so the red navigation and hero remain unchanged.
if (!component.includes('data-aleyna-page-header')) {
  const returnMatch = /\breturn\s*(?:\(\s*)?/m.exec(component);
  if (!returnMatch) fail('Could not find the PageHeader return statement. No project files were changed.');
  const from = returnMatch.index + returnMatch[0].length;
  const remainder = component.slice(from);
  const tagMatch = /<(div|section|header)\b/.exec(remainder);
  if (!tagMatch) fail('Could not identify the root div/section/header in PageHeader.tsx. No project files were changed.');
  const tagStart = from + tagMatch.index;

  let quote = null;
  let braceDepth = 0;
  let tagEnd = -1;
  for (let i = tagStart; i < component.length; i += 1) {
    const ch = component[i];
    if (quote) {
      if (ch === quote && component[i - 1] !== '\\') quote = null;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === '`') { quote = ch; continue; }
    if (ch === '{') { braceDepth += 1; continue; }
    if (ch === '}') { braceDepth = Math.max(0, braceDepth - 1); continue; }
    if (ch === '>' && braceDepth === 0) { tagEnd = i; break; }
  }
  if (tagEnd < 0) fail('Could not find the end of the PageHeader root opening tag. No project files were changed.');
  component = component.slice(0, tagEnd) + ' data-aleyna-page-header' + component.slice(tagEnd);
}

// Remove an earlier V2 block if present, then append exactly one fresh copy.
const escapedMarker = marker.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const blockRegex = new RegExp(`\\n?\\/\\* ${escapedMarker} \\*\\/[\\s\\S]*?(?=\\n\\/\\* ALEYNA_PAGE_HEADER_IMAGE_THEME_V2_END \\*\\/|$)`, 'g');
globalCss = globalCss.replace(blockRegex, '').replace(/\s+$/, '');
globalCss += `\n\n/* ${marker} */\n${themeCss}\n/* ALEYNA_PAGE_HEADER_IMAGE_THEME_V2_END */\n`;

// Prepare backups.
const backupDir = path.join(root, '.aleyna-backups', `page-header-image-${new Date().toISOString().replace(/[:.]/g, '-')}`);
fs.mkdirSync(backupDir, { recursive: true });
fs.copyFileSync(componentPath, path.join(backupDir, 'PageHeader.tsx.bak'));
fs.copyFileSync(cssPath, path.join(backupDir, 'globals.css.bak'));
const imageExisted = fs.existsSync(targetImagePath);
if (imageExisted) fs.copyFileSync(targetImagePath, path.join(backupDir, 'page-header-bg.png.bak'));
fs.writeFileSync(path.join(backupDir, 'image-state.json'), JSON.stringify({ existed: imageExisted, source: imageSourceLabel }, null, 2));

// Write the image into the public folder. Next.js serves /images/... from /public/images/.
fs.mkdirSync(path.dirname(targetImagePath), { recursive: true });
fs.copyFileSync(imageSource, targetImagePath);
fs.writeFileSync(componentPath, component, 'utf8');
fs.writeFileSync(cssPath, globalCss, 'utf8');

console.log('ALEYNA page-title header image update applied.');
console.log(`- Image source: ${imageSourceLabel}`);
console.log('- Public image: public/images/page-header-bg.png');
console.log('- CSS URL: /images/page-header-bg.png');
console.log('- Shared PageHeader text is white.');
console.log('- Red navigation, logo, and homepage Hero/video were not modified.');
console.log(`- Backup: ${path.relative(root, backupDir)}`);
