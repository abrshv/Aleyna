import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const cssPath = resolve(process.cwd(), 'src/app/globals.css');
const startMarker = '/* === ALEYNA HOME SECTION SPACING UPDATE: START === */';
const endMarker = '/* === ALEYNA HOME SECTION SPACING UPDATE: END === */';
const rules = `
${startMarker}
/* Mobile: 40px top/bottom per homepage section. */
@supports selector(body:has(main > section[data-aleyna-hero])) {
  body:has(main > section[data-aleyna-hero]) main > section:not([data-aleyna-hero]) {
    padding-block: 2.5rem !important;
  }

  /* Tablet: 48px top/bottom per homepage section. */
  @media (min-width: 640px) {
    body:has(main > section[data-aleyna-hero]) main > section:not([data-aleyna-hero]) {
      padding-block: 3rem !important;
    }
  }

  /* Desktop: 56px top/bottom per homepage section. */
  @media (min-width: 1024px) {
    body:has(main > section[data-aleyna-hero]) main > section:not([data-aleyna-hero]) {
      padding-block: 3.5rem !important;
    }
  }
}
${endMarker}
`;

let css;
try {
  css = await readFile(cssPath, 'utf8');
} catch (error) {
  console.error(`Could not read ${cssPath}. Run this script from the ALEYNA project root.`, error.message);
  process.exit(1);
}

const start = css.indexOf(startMarker);
const end = css.indexOf(endMarker);
if (start !== -1 && end !== -1 && end > start) {
  css = css.slice(0, start) + css.slice(end + endMarker.length);
}

await writeFile(cssPath, `${css.trimEnd()}\n\n${rules}`);
console.log('Applied ALEYNA homepage section spacing update to src/app/globals.css');
console.log('Existing styles and brand elements were preserved.');
