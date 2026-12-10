import type { Locale } from "@/i18n/config";
import type { Product } from "@/data/product-types";
import { localizeProduct } from "@/data/product-utils";

export type CatalogueSort = "recommended" | "name-asc" | "price-asc" | "price-desc";

/** Returns a new array. Missing prices remain at the end in either price sort direction. */
export function sortCatalogueProducts(products: Product[], mode: CatalogueSort, locale: Locale): Product[] {
  const indexed = products.map((product, index) => ({ product, index }));
  const collator = new Intl.Collator(locale, { sensitivity: "base", numeric: true });

  indexed.sort((left, right) => {
    const a = left.product;
    const b = right.product;

    if (mode === "name-asc") {
      const nameA = localizeProduct(a, locale).name.text;
      const nameB = localizeProduct(b, locale).name.text;
      return collator.compare(nameA, nameB) || left.index - right.index;
    }

    if (mode === "price-asc" || mode === "price-desc") {
      const priceA = a.priceEtb;
      const priceB = b.priceEtb;
      if (priceA === undefined && priceB !== undefined) return 1;
      if (priceA !== undefined && priceB === undefined) return -1;
      if (priceA !== undefined && priceB !== undefined && priceA !== priceB) {
        return mode === "price-asc" ? priceA - priceB : priceB - priceA;
      }
      return left.index - right.index;
    }

    const featuredDifference = Number(Boolean(b.featured)) - Number(Boolean(a.featured));
    if (featuredDifference) return featuredDifference;
    const orderDifference = (a.order ?? 999) - (b.order ?? 999);
    return orderDifference || left.index - right.index;
  });

  return indexed.map(({ product }) => product);
}
