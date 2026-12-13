import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const cssPath = resolve(process.cwd(), 'src/app/globals.css');
const startMarker = '/* === ALEYNA HOME SECTION SPACING UPDATE: START === */';
const endMarker = '/* === ALEYNA HOME SECTION SPACING UPDATE: END === */';

let css;
try {
  css = await readFile(cssPath, 'utf8');
} catch (error) {
  console.error(`Could not read ${cssPath}. Run this script from the ALEYNA project root.`, error.message);
  process.exit(1);
}

const start = css.indexOf(startMarker);
const end = css.indexOf(endMarker);
if (start === -1 || end === -1 || end < start) {
  console.log('No marked ALEYNA spacing update was found. Nothing changed.');
  process.exit(0);
}

css = `${css.slice(0, start)}${css.slice(end + endMarker.length)}`.replace(/\n{3,}/g, '\n\n');
await writeFile(cssPath, `${css.trimEnd()}\n`);
console.log('Removed the marked homepage spacing update.');
