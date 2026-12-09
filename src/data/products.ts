import type { Locale } from "@/i18n/config";
import type { CategoryKey, Scene } from "./categories";
import { categories } from "./categories";

/**
 * Product model. Field names mirror the planned Google Sheets columns (name_en, name_am, name_ti, ...),
 * so the Sheets integration only has to map rows to this type.
 */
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
  color?: string;
  dimensions?: string;
  featured?: boolean;
  available?: boolean;
  order?: number;
  /** True for temporary sample data only. */
  sample?: boolean;
};

export const categoryScene = (key: CategoryKey): Scene => categories.find((c) => c.key === key)?.scene ?? "living";

type Field = "name" | "description";
export type Localized = { text: string; lang: Locale; fallback: boolean };

/**
 * Picks the product text for a locale. Fallback order: requested language, English, the other
 * language, then (names only) the slug. Returns the language actually used so the UI can set `lang`.
 */
export function pickField(product: Product, field: Field, locale: Locale): Localized | null {
  const order: Locale[] = [locale, "en", ...(["am", "ti"] as Locale[]).filter((l) => l !== locale)];
  for (const l of order) {
    const v = (product as Record<string, unknown>)[`${field}_${l}`];
    if (typeof v === "string" && v.trim()) return { text: v.trim(), lang: l, fallback: l !== locale };
  }
  return field === "name" ? { text: product.slug, lang: "en", fallback: true } : null;
}

export const localizeProduct = (p: Product, locale: Locale) => ({
  name: pickField(p, "name", locale) as Localized,
  description: pickField(p, "description", locale),
});

const SAMPLE_DESC = {
  en: "Temporary sample listing used to preview the catalogue design. Real product details will be added by the business.",
  am: "የካታሎጉን ንድፍ ለማሳየት የቀረበ ጊዜያዊ የናሙና ዝርዝር ነው። እውነተኛ የምርት ዝርዝሮች በንግዱ ባለቤት ይታከላሉ።",
  ti: "ንኣሰራርዓ ካታሎግ ንምርኣይ ዝቐረበ ግዚያዊ ናሙና ዝርዝር እዩ። ሓቀኛ ዝርዝራት ምርቲ ኣብ ቀረባ እዋን ይወሃብ።",
};

/** TEMPORARY SAMPLE DATA, not real products. Replaced by Google Sheets data in the next phase. */
export const sampleProducts: Product[] = [
  { id: "sample-1", slug: "sample-sofa", category: "sofas", name_en: "Sample Sofa", name_am: "ናሙና ሶፋ", name_ti: "ናሙና ሶፋ", description_en: SAMPLE_DESC.en, description_am: SAMPLE_DESC.am, description_ti: SAMPLE_DESC.ti, featured: true, available: true, order: 1, sample: true },
  { id: "sample-2", slug: "sample-dining-table", category: "dining", name_en: "Sample Dining Table", name_am: "ናሙና የመመገቢያ ጠረጴዛ", name_ti: "ናሙና ናይ መግቢ ጠረጴዛ", description_en: SAMPLE_DESC.en, description_am: SAMPLE_DESC.am, description_ti: SAMPLE_DESC.ti, featured: true, available: true, order: 2, sample: true },
  { id: "sample-3", slug: "sample-bed", category: "bedroom", name_en: "Sample Bed", name_am: "ናሙና አልጋ", name_ti: "ናሙና ዓራት", description_en: SAMPLE_DESC.en, description_am: SAMPLE_DESC.am, description_ti: SAMPLE_DESC.ti, featured: true, available: true, order: 3, sample: true },
  { id: "sample-4", slug: "sample-wardrobe", category: "wardrobes", name_en: "Sample Wardrobe", name_am: "ናሙና ቁምሳጥን", name_ti: "ናሙና ቁም ሳጥን", description_en: SAMPLE_DESC.en, description_am: SAMPLE_DESC.am, description_ti: SAMPLE_DESC.ti, featured: true, available: true, order: 4, sample: true },
];

/** Single access point for catalogue data. The Google Sheets phase replaces the body of these functions. */
export async function getProducts(): Promise<Product[]> {
  return [...sampleProducts].sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
}
export const getProductBySlug = async (slug: string) => (await getProducts()).find((p) => p.slug === slug) ?? null;
export const getFeaturedProducts = async () => (await getProducts()).filter((p) => p.featured);
