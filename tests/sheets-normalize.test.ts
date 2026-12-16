import { describe, expect, it } from "vitest";
import {
  normalizeBoolean,
  normalizeCategoryRow,
  normalizeCategoryRows,
  normalizeImageUrl,
  normalizeProductRow,
} from "../src/lib/sheets/normalize";

const activeSofa = {
  id: "sofa-001",
  slug: "modern-sofa",
  name_en: "Modern Sofa",
  name_am: "ዘመናዊ ሶፋ",
  name_ti: "ዘመናዊ ሶፋ",
  category_id: "sofas",
  description_en: "A demonstration description",
  price_etb: "12,500",
  image_url: "https://images.example.test/sofa.jpg",
  gallery_urls: "https://images.example.test/sofa-2.jpg|https://images.example.test/sofa-3.jpg",
  featured: "TRUE",
  available: "FALSE",
  active: "TRUE",
  sort_order: "2",
};

describe("Google Sheets row normalization", () => {
  it("normalizes an active product without exposing its internal price field", () => {
    const product = normalizeProductRow(activeSofa);
    expect(product).not.toBeNull();
    expect(product).toMatchObject({
      id: "sofa-001",
      slug: "modern-sofa",
      category: "sofas",
      name_en: "Modern Sofa",
      featured: true,
      available: false,
      order: 2,
    });
    expect(product).not.toHaveProperty("priceEtb");
    expect(product?.gallery).toHaveLength(2);
  });

  it("does not publish inactive or malformed products", () => {
    expect(normalizeProductRow({ ...activeSofa, active: "FALSE" })).toBeNull();
    expect(normalizeProductRow({ ...activeSofa, category_id: "unknown" })).toBeNull();
    expect(normalizeProductRow({ ...activeSofa, name_en: "" })).toBeNull();
  });

  it("accepts the new TV Unit and Kitchen collection IDs", () => {
    expect(normalizeCategoryRow({ id: "tv-unit", slug: "tv-unit", name_en: "TV Unit", active: "TRUE" })?.key).toBe("tv-unit");
    expect(normalizeCategoryRow({ id: "kitchen", slug: "kitchen", name_en: "Kitchen", active: "TRUE" })?.key).toBe("kitchen");
  });

  it("maps the old Living Room category and its products to TV Unit", () => {
    expect(normalizeCategoryRow({
      id: "living",
      slug: "living-room",
      name_en: "Living Room",
      active: "TRUE",
    })).toMatchObject({
      key: "tv-unit",
      slug: "tv-unit",
      name_en: "TV Unit",
    });
    expect(normalizeProductRow({ ...activeSofa, category_id: "living" })?.category).toBe("tv-unit");
  });

  it("prefers the canonical TV Unit row when the old and new IDs coexist", () => {
    const categories = normalizeCategoryRows([
      { id: "living", slug: "living-room", name_en: "Living Room", active: "TRUE", sort_order: "1" },
      { id: "tv-unit", slug: "tv-unit", name_en: "TV Unit", active: "TRUE", sort_order: "2" },
      { id: "kitchen", slug: "kitchen", name_en: "Kitchen", active: "TRUE", sort_order: "3" },
    ]);
    expect(categories.filter((category) => category.key === "tv-unit")).toHaveLength(1);
    expect(categories.find((category) => category.key === "tv-unit")?.slug).toBe("tv-unit");
    expect(categories.some((category) => category.key === "kitchen")).toBe(true);
  });

  it("accepts only secure HTTPS image URLs", () => {
    expect(normalizeImageUrl("https://cdn.example.test/item.jpg")).toBe("https://cdn.example.test/item.jpg");
    expect(normalizeImageUrl("http://cdn.example.test/item.jpg")).toBeUndefined();
    expect(normalizeImageUrl("javascript:alert(1)")).toBeUndefined();
    expect(normalizeImageUrl("not-a-url")).toBeUndefined();
  });

  it("normalizes common spreadsheet boolean values", () => {
    expect(normalizeBoolean("TRUE")).toBe(true);
    expect(normalizeBoolean("no")).toBe(false);
    expect(normalizeBoolean("unknown")).toBeUndefined();
  });

  it("accepts active categories only when their IDs are supported", () => {
    expect(normalizeCategoryRow({ id: "sofas", slug: "sofas", name_en: "Sofas", active: "TRUE" })?.key).toBe("sofas");
    expect(normalizeCategoryRow({ id: "custom-made", slug: "custom-made", active: "TRUE" })).toBeNull();
    expect(normalizeCategoryRow({ id: "sofas", slug: "sofas", active: "FALSE" })).toBeNull();
  });
});
