#!/usr/bin/env node
/** Restore the latest backup created by apply-page-header-theme.mjs. */
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const backupsRoot = path.join(root, '.aleyna-backups');
if (!fs.existsSync(backupsRoot)) {
  console.error('No ALEYNA page-header backup directory was found.');
  process.exit(1);
}
const candidates = fs.readdirSync(backupsRoot)
  .filter((name) => name.startsWith('page-header-theme-'))
  .sort();
const latest = candidates.at(-1);
if (!latest) {
  console.error('No page-header theme backup was found.');
  process.exit(1);
}
const backupDir = path.join(backupsRoot, latest);
const componentBackup = path.join(backupDir, 'PageHeader.tsx.bak');
const cssBackup = path.join(backupDir, 'globals.css.bak');
if (!fs.existsSync(componentBackup) || !fs.existsSync(cssBackup)) {
  console.error(`Backup ${latest} is incomplete. No files were changed.`);
  process.exit(1);
}
fs.copyFileSync(componentBackup, path.join(root, 'src/components/ui/PageHeader.tsx'));
fs.copyFileSync(cssBackup, path.join(root, 'src/app/globals.css'));
const image = path.join(root, 'public/images/page-header-bg.webp');
const imageStatePath = path.join(backupDir, 'image-state.json');
const imageState = fs.existsSync(imageStatePath) ? JSON.parse(fs.readFileSync(imageStatePath, 'utf8')) : { existed: false };
const oldImage = path.join(backupDir, 'previous-page-header-bg.webp.bak');
if (imageState.existed && fs.existsSync(oldImage)) {
  fs.copyFileSync(oldImage, image);
} else if (fs.existsSync(image)) {
  fs.unlinkSync(image);
}
console.log(`Restored PageHeader.tsx and globals.css from ${latest}.`);
console.log('Removed public/images/page-header-bg.webp.');
