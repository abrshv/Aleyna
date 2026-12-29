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
  {
    key: "sofas",
    id: "sofas",
    slug: "sofas",
    scene: "sofa",
    name_en: "Sofas",
    order: 3,
  },
];

const designRow = {
  id: "design-001",
  slug: "modern-tv-unit",
  name_en: "Modern TV Unit",
  name_am: "ዘመናዊ መቐመጢ ቲቪ",
  name_ti: "ዘመናዊ መቐመጢ ቲቪ",
  description_en: "A clean-lined unit for a contemporary home.",
  lead_time_en: "3-4 weeks",
  lead_time_am: "3-4 ሳምንታት",
  lead_time_ti: "3-4 ሰሙናት",
  available_for_order: "TRUE",
  active: "TRUE",
  sort_order: "1",
};

describe("Made-to-order designs without retired specification columns", () => {
  it("normalizes design details and lead time without specification columns", () => {
    const design = normalizeMadeToOrderRow(designRow, categories);

    expect(design?.name.en).toBe("Modern TV Unit");
    expect(design?.leadTime).toEqual({
      en: "3-4 weeks",
      am: "3-4 ሳምንታት",
      ti: "3-4 ሰሙናት",
    });
  });

  it("derives the catalogue filter from the design name and slug", () => {
    const design = normalizeMadeToOrderRow(designRow, categories);
    expect(design?.categoryFilter).toBe("tv");
  });

  it("recognizes sofa designs without a category column", () => {
    const design = normalizeMadeToOrderRow(
      { ...designRow, slug: "modern-l-shape-sofa", name_en: "Modern L-Shape Sofa" },
      categories,
    );
    expect(design?.categoryFilter).toBe("sofas");
  });

  it("leaves the category filter empty when the design name has no category clue", () => {
    const design = normalizeMadeToOrderRow(
      { ...designRow, slug: "signature-design", name_en: "Signature Design" },
      categories,
    );
    expect(design?.categoryFilter).toBeUndefined();
  });

  it("does not publish designs that are inactive or unavailable for order", () => {
    expect(normalizeMadeToOrderRow({ ...designRow, active: "FALSE" }, categories)).toBeNull();
    expect(normalizeMadeToOrderRow({ ...designRow, available_for_order: "FALSE" }, categories)).toBeNull();
  });
});
