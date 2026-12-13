import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const root = process.cwd();
const localizedLabel = `  const furnitureDesignsLabel = ({\n    en: "Furniture Designs",\n    am: "የቤት ዕቃ ዲዛይኖች",\n    ti: "ንድፊ ኣቑሑት ገዛ",\n  } as const)[locale];`;

async function patchFile(relativePath, edits) {
  const absolutePath = resolve(root, relativePath);
  let source;
  try {
    source = await readFile(absolutePath, "utf8");
  } catch {
    throw new Error(`Cannot read ${relativePath}. Run this script from the ALEYNA project root.`);
  }
  let changed = false;
  for (const { anchor, replacement, already } of edits) {
    if (source.includes(already)) continue;
    const occurrences = source.split(anchor).length - 1;
    if (occurrences !== 1) {
      throw new Error(`Expected exactly one patch location in ${relativePath}, found ${occurrences}. No file was written.`);
    }
    source = source.replace(anchor, replacement);
    changed = true;
  }
  if (changed) await writeFile(absolutePath, source, "utf8");
  console.log(`${changed ? "Updated" : "Already updated"}: ${relativePath}`);
}

await patchFile("src/components/layout/Header.tsx", [
  {
    anchor: "  const { nav, brand } = dict;\n  const links = [",
    replacement: `  const { nav, brand } = dict;\n${localizedLabel}\n  const links = [`,
    already: "const furnitureDesignsLabel = ({",
  },
  {
    anchor: '    { href: "/collections", label: nav.collections },',
    replacement: '    { href: "/collections", label: nav.collections },\n    { href: "/furniture-designs", label: furnitureDesignsLabel },',
    already: '{ href: "/furniture-designs", label: furnitureDesignsLabel },',
  },
]);

await patchFile("src/components/layout/Footer.tsx", [
  {
    anchor: "  const { footer, nav, brand, categories: categoryNames } = dict;",
    replacement: `  const { footer, nav, brand, categories: categoryNames } = dict;\n${localizedLabel}`,
    already: "const furnitureDesignsLabel = ({",
  },
  {
    anchor: '{ href: "/collections", label: nav.collections }, { href: "/about", label: nav.about },',
    replacement: '{ href: "/collections", label: nav.collections }, { href: "/furniture-designs", label: furnitureDesignsLabel }, { href: "/about", label: nav.about },',
    already: '{ href: "/furniture-designs", label: furnitureDesignsLabel },',
  },
]);

await patchFile("src/app/[locale]/page.tsx", [
  {
    anchor: 'import { FeaturedProducts } from "@/components/home/FeaturedProducts";',
    replacement: 'import { FeaturedProducts } from "@/components/home/FeaturedProducts";\nimport { FurnitureDesignsPreview } from "@/components/home/FurnitureDesignsPreview";',
    already: 'import { FurnitureDesignsPreview } from "@/components/home/FurnitureDesignsPreview";',
  },
  {
    anchor: '      <Collections locale={locale} dict={dict} />',
    replacement: '      <Collections locale={locale} dict={dict} />\n      <FurnitureDesignsPreview locale={locale} />',
    already: '<FurnitureDesignsPreview locale={locale} />',
  },
]);

console.log("\nFurniture Designs integration applied. The red ALEYNA header styling and existing TIMELESS LIVING hero content were not changed.");
console.log("Next: run npm run typecheck, npm run lint, npm test, npm run i18n:check, and npm run build.");
