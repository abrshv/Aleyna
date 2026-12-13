/**
 * Helpers for separating ready-stock products from made-to-order designs.
 * Keep this as a view/filter concern; both catalogues continue to use the
 * same read-only Google Sheets feed.
 */

export type FulfillmentType = "in_stock" | "made_to_order" | "both";

export interface FulfillmentTaggedProduct {
  fulfillment_type?: string | null;
  [key: string]: unknown;
}

/**
 * Normalizes values supplied by Google Sheets.
 * Missing/unknown values default to in_stock for backward compatibility.
 */
export function getFulfillmentType(value: unknown): FulfillmentType {
  const normalized = String(value ?? "")
    .trim()
    .toLowerCase()
    .replace(/[\s-]+/g, "_");

  if (normalized === "made_to_order") return "made_to_order";
  if (normalized === "both") return "both";
  return "in_stock";
}

/** Products shown in the existing ready-stock Collections / Store catalogue. */
export function getInStockProducts<T extends FulfillmentTaggedProduct>(
  products: readonly T[],
): T[] {
  return products.filter((product) => {
    const type = getFulfillmentType(product.fulfillment_type);
    return type === "in_stock" || type === "both";
  });
}

/** Designs shown in the Made to Order catalogue. */
export function getMadeToOrderProducts<T extends FulfillmentTaggedProduct>(
  products: readonly T[],
): T[] {
  return products.filter((product) => {
    const type = getFulfillmentType(product.fulfillment_type);
    return type === "made_to_order" || type === "both";
  });
}
