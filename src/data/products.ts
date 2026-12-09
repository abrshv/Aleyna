import type { Product } from "./product-types";
import { getCatalogueData } from "@/lib/sheets/catalogue";

export type { Product } from "./product-types";
export type { Localized } from "./product-utils";
export { categoryScene, localizeProduct, pickField, pickProductSpecification } from "./product-utils";

/** Single server-side access points used by the existing homepage and catalogue pages. */
export async function getProducts(): Promise<Product[]> {
  return (await getCatalogueData()).products;
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  return (await getProducts()).find((product) => product.slug === slug) ?? null;
}

export async function getFeaturedProducts(): Promise<Product[]> {
  return (await getProducts()).filter((product) => product.featured);
}
