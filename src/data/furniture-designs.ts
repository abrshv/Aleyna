import type { Locale } from "@/i18n/config";
import type { DesignFilter } from "./furniture-design-copy";

export type FurnitureDesignCategory = Exclude<DesignFilter, "all">;

/** A made-to-order design normalized from the MadeToOrderDesigns sheet. */
export type FurnitureDesign = {
  id: string;
  slug: string;
  code: string;
  category: Record<Locale, string>;
  categoryFilter?: FurnitureDesignCategory;
  name: Record<Locale, string>;
  description: Record<Locale, string>;
  imageUrl?: string;
  gallery: string[];
  material: Record<Locale, string>;
  color: Record<Locale, string>;
  dimensions: string;
  customizationOptions: string[];
  priceType: "fixed" | "quote";
  priceEtb?: number;
  leadTime: Record<Locale, string>;
  order: number;
};
