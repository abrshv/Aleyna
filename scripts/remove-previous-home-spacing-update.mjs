import { readFile, writeFile, unlink } from 'node:fs/promises';
import { resolve } from 'node:path';

const cssPath = resolve(process.cwd(), 'src/app/globals.css');
const startMarker = '/* === ALEYNA HOME SECTION SPACING UPDATE: START === */';
const endMarker = '/* === ALEYNA HOME SECTION SPACING UPDATE: END === */';

let css;
try {
  css = await readFile(cssPath, 'utf8');
} catch (error) {
  console.error('Could not read src/app/globals.css. Run this script from the ALEYNA project root.');
  console.error(error.message);
  process.exit(1);
}

const start = css.indexOf(startMarker);
const end = css.indexOf(endMarker);
if (start === -1 || end === -1 || end < start) {
  console.log('The earlier marked homepage spacing update was not found. Nothing changed.');
  process.exit(0);
}

css = `${css.slice(0, start)}${css.slice(end + endMarker.length)}`.replace(/\n{3,}/g, '\n\n');
await writeFile(cssPath, `${css.trimEnd()}\n`, 'utf8');
console.log('Removed the earlier homepage section-spacing override.');
console.log('Note: the original larger section gaps are restored.');

for (const relativePath of [
  'scripts/apply-home-spacing-update.mjs',
  'scripts/remove-home-spacing-update.mjs',
  'styles/home-section-spacing.css',
]) {
  try {
    await unlink(resolve(process.cwd(), relativePath));
    console.log(`Removed old patch helper: ${relativePath}`);
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
}
