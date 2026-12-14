#!/usr/bin/env node
/** Restores the latest backup created by apply-page-header-image.mjs. */
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const backupsRoot = path.join(root, '.aleyna-backups');
if (!fs.existsSync(backupsRoot)) {
  console.error('No ALEYNA backup directory found.');
  process.exit(1);
}
const candidates = fs.readdirSync(backupsRoot)
  .filter((name) => name.startsWith('page-header-image-'))
  .sort();
const latest = candidates.at(-1);
if (!latest) {
  console.error('No page-header image backup found.');
  process.exit(1);
}
const dir = path.join(backupsRoot, latest);
const componentBackup = path.join(dir, 'PageHeader.tsx.bak');
const cssBackup = path.join(dir, 'globals.css.bak');
if (!fs.existsSync(componentBackup) || !fs.existsSync(cssBackup)) {
  console.error(`Backup ${latest} is incomplete; no files changed.`);
  process.exit(1);
}
fs.copyFileSync(componentBackup, path.join(root, 'src/components/ui/PageHeader.tsx'));
fs.copyFileSync(cssBackup, path.join(root, 'src/app/globals.css'));
const target = path.join(root, 'public/images/page-header-bg.png');
const statePath = path.join(dir, 'image-state.json');
const state = fs.existsSync(statePath) ? JSON.parse(fs.readFileSync(statePath, 'utf8')) : { existed: false };
const oldImage = path.join(dir, 'page-header-bg.png.bak');
if (state.existed && fs.existsSync(oldImage)) {
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.copyFileSync(oldImage, target);
} else if (fs.existsSync(target)) {
  fs.unlinkSync(target);
}
console.log(`Restored PageHeader.tsx and globals.css from ${latest}.`);
console.log('Restored the previous public header image state.');
