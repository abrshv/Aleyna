import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const backupDir = path.join(root, '.aleyna-backups', 'made-to-order-section-update');
const targets = [
  { backup: path.join(backupDir, 'page.tsx'), target: path.join(root, 'src/app/[locale]/page.tsx') },
  { backup: path.join(backupDir, 'en.ts'), target: path.join(root, 'src/locales/en.ts') },
];

if (!targets.every(({ backup, target }) => fs.existsSync(backup) && fs.existsSync(target))) {
  console.error('Update backups were not found. Nothing was changed.');
  process.exit(1);
}

for (const { backup, target } of targets) fs.copyFileSync(backup, target);
fs.rmSync(backupDir, { recursive: true, force: true });
console.log('Rolled back the Made to Order section update.');
