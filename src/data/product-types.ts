import type { CategoryKey } from "@/data/categories";

/** Internal product model consumed by the existing homepage and catalogue UI. */
export type Product = {
  id: string;
  slug: string;
  category: CategoryKey;
  name_en: string;
  name_am?: string;
  name_ti?: string;
  description_en?: string;
  description_am?: string;
  description_ti?: string;
  priceEtb?: number;
  mainImage?: string;
  gallery?: string[];
  material?: string;
  material_en?: string;
  material_am?: string;
  material_ti?: string;
  color?: string;
  color_en?: string;
  color_am?: string;
  color_ti?: string;
  dimensions?: string;
  featured?: boolean;
  available?: boolean;
  order?: number;
  /** True only for the built-in demonstration catalogue. */
  sample?: boolean;
};
