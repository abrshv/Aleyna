import type { Locale } from "@/i18n/config";
import type { CategoryKey, Scene } from "./categories";

/**
 * TEMPORARY SAMPLE DATA: not real products. Shown with a visible "Sample" tag.
 * Shape mirrors the planned Google Sheets columns (names per language, optional price in ETB).
 */
export type SampleProduct = {
  id: string;
  slug: string;
  category: CategoryKey;
  scene: Scene;
  name: Record<Locale, string>;
  priceEtb?: number;
};

export const sampleProducts: SampleProduct[] = [
  { id: "sample-1", slug: "sample-sofa", category: "sofas", scene: "sofa", name: { en: "Sample Sofa", am: "ናሙና ሶፋ", ti: "ናሙና ሶፋ" } },
  { id: "sample-2", slug: "sample-dining-table", category: "dining", scene: "dining", name: { en: "Sample Dining Table", am: "ናሙና የመመገቢያ ጠረጴዛ", ti: "ናሙና ናይ መግቢ ጠረጴዛ" } },
  { id: "sample-3", slug: "sample-bed", category: "bedroom", scene: "bedroom", name: { en: "Sample Bed", am: "ናሙና አልጋ", ti: "ናሙና ዓራት" } },
  { id: "sample-4", slug: "sample-wardrobe", category: "wardrobes", scene: "wardrobe", name: { en: "Sample Wardrobe", am: "ናሙና ቁምሳጥን", ti: "ናሙና ቁም ሳጥን" } },
];
