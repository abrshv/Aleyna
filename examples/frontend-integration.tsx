/**
 * Integration example only. Adapt the variable names to the components that
 * already receive the products returned by your catalogue hook/context.
 */
import {
  getInStockProducts,
  getMadeToOrderProducts,
  type FulfillmentTaggedProduct,
} from "@/lib/catalogue/fulfillment";

// `products` is the existing products array parsed from the Apps Script feed.
export function splitCatalogueProducts<Product extends FulfillmentTaggedProduct>(
  products: readonly Product[],
) {
  return {
    storeProducts: getInStockProducts(products),
    madeToOrderDesigns: getMadeToOrderProducts(products),
  };
}

// Existing Collections page: pass `storeProducts` to the existing product grid.
// Existing FurnitureDesignsPreview / Made to Order section:
// pass `madeToOrderDesigns` to its existing design grid.
// Do not create a second spreadsheet or a second catalogue API.
