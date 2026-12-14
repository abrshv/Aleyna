#!/usr/bin/env node
/**
 * Restore ALEYNA's original light page-title headers:
 * white background, dark heading/body text, and original brand eyebrow color.
 *
 * This script reverses the page-header theme patches from:
 * - apply-page-header-theme.mjs (ALEYNA_SHARED_PAGE_HEADER_THEME_V1)
 * - apply-page-header-image.mjs (ALEYNA_PAGE_HEADER_IMAGE_THEME_V2)
 *
 * It intentionally does not touch the red global navigation, logo, homepage
 * hero/video, page content, or unrelated background tokens.
 */
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const componentPath = path.join(root, 'src/components/ui/PageHeader.tsx');
const cssPath = path.join(root, 'src/app/globals.css');
const backupRoot = path.join(root, '.aleyna-backups');
const imageTargets = [
  {
    target: path.join(root, 'public/images/page-header-bg.webp'),
    stateName: 'image-state.json',
    backupName: 'previous-page-header-bg.webp.bak',
    prefixes: ['page-header-theme-'],
  },
  {
    target: path.join(root, 'public/images/page-header-bg.png'),
    stateName: 'image-state.json',
    backupName: 'page-header-bg.png.bak',
    prefixes: ['page-header-image-'],
  },
];

function stop(message) {
  console.error(`\nALEYNA header restore stopped: ${message}\n`);
  process.exit(1);
}

if (!fs.existsSync(componentPath) || !fs.existsSync(cssPath)) {
  stop('Run this command from the ALEYNA project root (the folder containing package.json and src/).');
}

function listBackupDirs() {
  if (!fs.existsSync(backupRoot)) return [];
  return fs.readdirSync(backupRoot, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .filter((name) => name.startsWith('page-header-theme-') || name.startsWith('page-header-image-'))
    .sort((a, b) => {
      const ta = a.slice(a.indexOf('-20') + 1);
      const tb = b.slice(b.indexOf('-20') + 1);
      return ta.localeCompare(tb);
    })
    .map((name) => path.join(backupRoot, name));
}

function isPristineBackup(dir) {
  const componentBackup = path.join(dir, 'PageHeader.tsx.bak');
  const cssBackup = path.join(dir, 'globals.css.bak');
  if (!fs.existsSync(componentBackup) || !fs.existsSync(cssBackup)) return false;
  const component = fs.readFileSync(componentBackup, 'utf8');
  const css = fs.readFileSync(cssBackup, 'utf8');
  const componentWasPatched = /data-aleyna-page-header|page-title-banner/.test(component);
  const cssWasPatched = /ALEYNA_SHARED_PAGE_HEADER_THEME_V1|ALEYNA_PAGE_HEADER_IMAGE_THEME_V2|\.page-title-banner/.test(css);
  return !componentWasPatched && !cssWasPatched;
}

function removeCssBlockByMarkers(css, startMarker, endMarker) {
  const start = css.indexOf(startMarker);
  if (start < 0) return css;
  const end = css.indexOf(endMarker, start);
  if (end >= 0) return css.slice(0, start).replace(/\s+$/, '') + '\n';
  // V1 was appended at the end of globals.css and did not have an end marker.
  if (startMarker.includes('ALEYNA_SHARED_PAGE_HEADER_THEME_V1')) {
    return css.slice(0, start).replace(/\s+$/, '') + '\n';
  }
  return css;
}

function removeInjectedClassTokens(source) {
  return source.replace(/className=(['"])([^'"]*)\1/g, (whole, quote, value) => {
    const cleaned = value
      .split(/\s+/)
      .filter((token) => token && token !== 'page-title-banner')
      .join(' ');
    return `className=${quote}${cleaned}${quote}`;
  });
}

const backupDirs = listBackupDirs();
const pristineDir = backupDirs.find(isPristineBackup);
let restoredFromBackup = false;

if (pristineDir) {
  fs.copyFileSync(path.join(pristineDir, 'PageHeader.tsx.bak'), componentPath);
  fs.copyFileSync(path.join(pristineDir, 'globals.css.bak'), cssPath);
  restoredFromBackup = true;
  console.log(`Restored the original PageHeader.tsx and globals.css from ${path.relative(root, pristineDir)}.`);
} else {
  // Fallback for projects where backups were removed or only patched backups remain.
  let component = fs.readFileSync(componentPath, 'utf8');
  let css = fs.readFileSync(cssPath, 'utf8');

  component = component.replace(/\sdata-aleyna-page-header(?=\s|\/?>)/g, '');
  component = removeInjectedClassTokens(component);

  css = removeCssBlockByMarkers(
    css,
    '/* ALEYNA_PAGE_HEADER_IMAGE_THEME_V2 */',
    '/* ALEYNA_PAGE_HEADER_IMAGE_THEME_V2_END */'
  );
  css = removeCssBlockByMarkers(
    css,
    '/* ALEYNA_SHARED_PAGE_HEADER_THEME_V1 */',
    '/* ALEYNA_SHARED_PAGE_HEADER_THEME_V1_END */'
  );

  // Also remove an older explicitly named page-title-banner CSS block if present.
  // These rules were introduced by the prior header-theme patch.
  css = css.replace(/(?:\n|^)\/\*[^*]*(?:ALEYNA[^*]*page-title-banner|page-title-banner)[^*]*\*\/[\s\S]*?(?=\n\/\*|$)/gi, '\n');

  fs.writeFileSync(componentPath, component, 'utf8');
  fs.writeFileSync(cssPath, css.replace(/\s+$/, '') + '\n', 'utf8');
  console.log('No untouched backup was found; removed the known injected header attribute and theme CSS markers.');
}

// Restore or remove the background image files created by the two header patches.
for (const item of imageTargets) {
  const relevantDirs = backupDirs.filter((dir) => item.prefixes.some((prefix) => path.basename(dir).startsWith(prefix)));
  const stateDir = relevantDirs.find((dir) => fs.existsSync(path.join(dir, item.stateName)));
  if (!stateDir) {
    // With a pristine source backup, remove only images owned by this patch when no state exists.
    if (restoredFromBackup && fs.existsSync(item.target)) {
      fs.unlinkSync(item.target);
      console.log(`Removed patch image ${path.relative(root, item.target)} (no pre-existing image was recorded).`);
    }
    continue;
  }

  let state;
  try {
    state = JSON.parse(fs.readFileSync(path.join(stateDir, item.stateName), 'utf8'));
  } catch {
    console.warn(`Could not read image-state file in ${path.relative(root, stateDir)}; leaving ${path.relative(root, item.target)} untouched.`);
    continue;
  }

  const savedImage = path.join(stateDir, item.backupName);
  if (state.existed && fs.existsSync(savedImage)) {
    fs.mkdirSync(path.dirname(item.target), { recursive: true });
    fs.copyFileSync(savedImage, item.target);
    console.log(`Restored previous image ${path.relative(root, item.target)}.`);
  } else if (!state.existed && fs.existsSync(item.target)) {
    fs.unlinkSync(item.target);
    console.log(`Removed patch image ${path.relative(root, item.target)}.`);
  }
}

console.log('\nALEYNA page-title headers restored to the original light appearance.');
console.log('- White page-header background from the original component.');
console.log('- Original dark page-title text and red brand eyebrow styles.');
console.log('- Red navigation, logo, homepage hero/video, and page content were not changed.');
console.log('- No global brand color tokens were modified.');
