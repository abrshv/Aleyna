import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const backupDir = path.join(root, '.aleyna-backups', 'made-to-order-final-fix');
const files = [
  [path.join(backupDir, 'page.tsx'), path.join(root, 'src/app/[locale]/page.tsx')],
  [path.join(backupDir, 'en.ts'), path.join(root, 'src/locales/en.ts')],
];
let restored = 0;
for (const [backup, target] of files) {
  if (fs.existsSync(backup)) {
    fs.copyFileSync(backup, target);
    restored += 1;
    console.log(`Restored ${path.relative(root, target)}`);
  }
}
if (!restored) {
  console.error('No backup found. Nothing was changed.');
  process.exit(1);
}
console.log('Rollback complete.');
