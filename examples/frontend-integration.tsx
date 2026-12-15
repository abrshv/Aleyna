/**
 * Integration example only. Adapt the variable names to the components that
 * already receive the products returned by your catalogue hook/context.
 */
import {
  getInStockProducts,
  getMadeToOrderProducts,
} from "@/lib/catalogue/fulfillment";

// `products` is the existing products array parsed from the Apps Script feed.
const storeProducts = getInStockProducts(products);
const madeToOrderDesigns = getMadeToOrderProducts(products);

// Existing Collections page: pass `storeProducts` to the existing product grid.
// Existing FurnitureDesignsPreview / Made to Order section:
// pass `madeToOrderDesigns` to its existing design grid.
// Do not create a second spreadsheet or a second catalogue API.
