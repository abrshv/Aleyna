import { describe, expect, it } from "vitest";
import type { Product } from "@/data/product-types";
import { sortCatalogueProducts } from "@/lib/catalogue-sort";
import { absoluteProductUrl, buildProductInquiryMessage } from "@/lib/product-inquiry";

const products: Product[] = [
  { id: "p1", slug: "chair", category: "chairs", name_en: "Wood Chair", name_am: "የእንጨት ወንበር", priceEtb: 1500, featured: false, order: 2 },
  { id: "p2", slug: "sofa", category: "sofas", name_en: "Beige Sofa", name_am: "ቢዥ ሶፋ", priceEtb: 45000, featured: true, order: 1 },
  { id: "p3", slug: "table", category: "tables", name_en: "Oak Table", name_am: "የኦክ ጠረጴዛ", featured: false, order: 3 },
];

describe("Phase 5 catalogue sorting", () => {
  it("puts featured products first in recommended order", () => {
    expect(sortCatalogueProducts(products, "recommended", "en").map((product) => product.id)).toEqual(["p2", "p1", "p3"]);
  });

  it("sorts names using the selected language", () => {
    expect(sortCatalogueProducts(products, "name-asc", "en").map((product) => product.id)).toEqual(["p2", "p3", "p1"]);
  });

  it("keeps products without a price at the end", () => {
    expect(sortCatalogueProducts(products, "price-asc", "en").map((product) => product.id)).toEqual(["p1", "p2", "p3"]);
    expect(sortCatalogueProducts(products, "price-desc", "en").map((product) => product.id)).toEqual(["p2", "p1", "p3"]);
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
