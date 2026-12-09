import { describe, expect, it } from "vitest";
import {
  normalizeBoolean,
  normalizeCategoryRow,
  normalizeImageUrl,
  normalizePrice,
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
  it("normalizes an active product to the existing UI model", () => {
    const product = normalizeProductRow(activeSofa);
    expect(product).not.toBeNull();
    expect(product).toMatchObject({
      id: "sofa-001",
      slug: "modern-sofa",
      category: "sofas",
      name_en: "Modern Sofa",
      priceEtb: 12500,
      featured: true,
      available: false,
      order: 2,
    });
    expect(product?.gallery).toHaveLength(2);
  });

  it("does not publish inactive or malformed products", () => {
    expect(normalizeProductRow({ ...activeSofa, active: "FALSE" })).toBeNull();
    expect(normalizeProductRow({ ...activeSofa, category_id: "unknown" })).toBeNull();
    expect(normalizeProductRow({ ...activeSofa, name_en: "" })).toBeNull();
  });

  it("treats blank and invalid prices as missing, not zero", () => {
    expect(normalizePrice("")).toBeUndefined();
    expect(normalizePrice("not a price")).toBeUndefined();
    expect(normalizePrice("ETB 4,250")).toBe(4250);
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
