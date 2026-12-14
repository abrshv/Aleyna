import { describe, expect, it } from "vitest";
import type { Product } from "@/data/product-types";
import { sortCatalogueProducts } from "@/lib/catalogue-sort";
import { absoluteProductUrl, buildProductInquiryMessage } from "@/lib/product-inquiry";

const products: Product[] = [
  { id: "p1", slug: "chair", category: "chairs", name_en: "Wood Chair", name_am: "የእንጨት ወንበር", featured: false, order: 2 },
  { id: "p2", slug: "sofa", category: "sofas", name_en: "Beige Sofa", name_am: "ቢዥ ሶፋ", featured: true, order: 1 },
  { id: "p3", slug: "table", category: "tables", name_en: "Oak Table", featured: false, order: 3 },
  { id: "p4", slug: "accent-chair", category: "chairs", name_en: "Amber Accent Chair", featured: true, order: 4 },
];

describe("Catalogue sorting", () => {
  it("recommends featured products first and then follows the manual order", () => {
    expect(sortCatalogueProducts(products, "recommended", "en").map((product) => product.id)).toEqual(["p2", "p4", "p1", "p3"]);
  });

  it("puts featured products first and alphabetizes within each group", () => {
    expect(sortCatalogueProducts(products, "featured", "en").map((product) => product.id)).toEqual(["p4", "p2", "p3", "p1"]);
  });

  it("sorts names A to Z and Z to A", () => {
    expect(sortCatalogueProducts(products, "name-asc", "en").map((product) => product.id)).toEqual(["p4", "p2", "p3", "p1"]);
    expect(sortCatalogueProducts(products, "name-desc", "en").map((product) => product.id)).toEqual(["p1", "p3", "p2", "p4"]);
  });

  it("follows the Google Sheets custom order", () => {
    expect(sortCatalogueProducts(products, "custom-order", "en").map((product) => product.id)).toEqual(["p2", "p1", "p3", "p4"]);
  });
});

describe("Phase 5 product inquiry message", () => {
  it("contains product name and its full product URL", () => {
    const message = buildProductInquiryMessage({
      intro: "Hello ALEYNA",
      productLabel: "Product",
      urlLabel: "Product page",
      request: "Please share more details.",
    }, "Modern Beige Sofa", "https://aleyna3.netlify.app/en/collections/modern-beige-sofa");

    expect(message).toContain("Modern Beige Sofa");
    expect(message).toContain("https://aleyna3.netlify.app/en/collections/modern-beige-sofa");
    expect(message).toContain("Please share more details.");
  });
});

describe("Phase 5 product URL", () => {
  it("uses the configured public domain", () => {
    expect(absoluteProductUrl("/en/collections/sofa", "https://aleyna3.netlify.app")).toBe("https://aleyna3.netlify.app/en/collections/sofa");
  });

  it("does not return a localhost URL when a production base is invalid", () => {
    expect(absoluteProductUrl("/en/collections/sofa", "not-a-url")).toBe("/en/collections/sofa");
  });
});
