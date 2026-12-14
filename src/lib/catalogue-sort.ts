import type { Locale } from "@/i18n/config";
import type { Product } from "@/data/product-types";
import { localizeProduct } from "@/data/product-utils";

export type CatalogueSort =
  | "recommended"
  | "featured"
  | "name-asc"
  | "name-desc"
  | "custom-order";

/**
 * Returns a new array without mutating the catalogue data.
 * Recommended prioritizes featured products and then uses the Google Sheets order.
 * Featured prioritizes featured products and alphabetizes within each group.
 * Custom Order follows the Google Sheets sort_order column exactly.
 */
export function sortCatalogueProducts(products: Product[], mode: CatalogueSort, locale: Locale): Product[] {
  const indexed = products.map((product, index) => ({ product, index }));
  const collator = new Intl.Collator(locale, { sensitivity: "base", numeric: true });

  const compareNames = (a: Product, b: Product) => {
    const nameA = localizeProduct(a, locale).name.text;
    const nameB = localizeProduct(b, locale).name.text;
    return collator.compare(nameA, nameB);
  };

  const compareCustomOrder = (a: Product, b: Product) => (a.order ?? 999) - (b.order ?? 999);

  indexed.sort((left, right) => {
    const a = left.product;
    const b = right.product;

    if (mode === "name-asc") {
      return compareNames(a, b) || left.index - right.index;
    }

    if (mode === "name-desc") {
      return compareNames(b, a) || left.index - right.index;
    }

    if (mode === "custom-order") {
      return compareCustomOrder(a, b) || left.index - right.index;
    }

    const featuredDifference = Number(Boolean(b.featured)) - Number(Boolean(a.featured));
    if (featuredDifference) return featuredDifference;

    if (mode === "featured") {
      return compareNames(a, b) || compareCustomOrder(a, b) || left.index - right.index;
    }

    return compareCustomOrder(a, b) || left.index - right.index;
  });

  return indexed.map(({ product }) => product);
}
