import { describe, expect, it } from "vitest";
import type { CatalogueCategory } from "../src/lib/sheets/types";
import { normalizeMadeToOrderRow } from "../src/lib/sheets/made-to-order";

const categories: CatalogueCategory[] = [
  {
    key: "tv",
    id: "tv",
    slug: "tv-unit",
    scene: "tv",
    name_en: "TV Unit",
    name_am: "የቲቪ ማቆሚያ",
    name_ti: "መቐመጢ ቲቪ",
    order: 1,
  },
  {
    key: "kitchen",
    id: "kitchen",
    slug: "kitchen",
    scene: "kitchen",
    name_en: "Kitchen",
    name_am: "ወጥ ቤት",
    name_ti: "ክፍሊ ምግቢ",
    order: 2,
  },
];

const designRow = {
  id: "design-001",
  slug: "modern-tv-unit",
  name_en: "Modern TV Unit",
  category_en: "TV Unit",
  category_am: "የቲቪ ማቆሚያ",
  category_ti: "መቐመጢ ቲቪ",
  active: "TRUE",
  available_for_order: "TRUE",
};

describe("Made-to-order category matching", () => {
  it("matches a design to a category using its localized spreadsheet name", () => {
    const design = normalizeMadeToOrderRow(designRow, categories);
    expect(design?.categoryFilter).toBe("tv");
  });

  it("supports categories such as Kitchen from the Categories worksheet", () => {
    const design = normalizeMadeToOrderRow(
      { ...designRow, category_en: "Kitchen", category_am: "ወጥ ቤት", category_ti: "ክፍሊ ምግቢ" },
      categories,
    );
    expect(design?.categoryFilter).toBe("kitchen");
  });

  it("does not map a design to an inactive or absent category", () => {
    const design = normalizeMadeToOrderRow(
      { ...designRow, category_en: "Kitchen", category_am: "ወጥ ቤት", category_ti: "ክፍሊ ምግቢ" },
      categories.filter((category) => category.key !== "kitchen"),
    );
    expect(design?.categoryFilter).toBeUndefined();
  });
});
