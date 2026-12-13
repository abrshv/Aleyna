import type { CategoryKey, Scene } from "@/data/categories";

/** Category row after normalization. IDs must match the current category keys. */
export type CatalogueCategory = {
  key: CategoryKey;
  id: CategoryKey;
  slug: string;
  scene: Scene;
  name_en?: string;
  name_am?: string;
  name_ti?: string;
  imageUrl?: string;
  order: number;
};

export type AppsScriptPayload = {
  success: boolean;
  updatedAt?: string;
  products?: unknown[];
  categories?: unknown[];
  madeToOrderDesigns?: unknown[];
  message?: string;
};

export type CatalogueData = {
  products: import("@/data/product-types").Product[];
  categories: CatalogueCategory[];
  source: "google-sheets" | "sample";
  updatedAt?: string;
};
