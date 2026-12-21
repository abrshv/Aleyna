import type { Locale } from "@/i18n/config";
import type { CategoryKey, Scene } from "./categories";
import type { Product } from "./product-types";

export const categoryScene = (key: CategoryKey): Scene => {
  const scenes: Record<CategoryKey, Scene> = {
    living: "living",
    bedroom: "bedroom",
    dining: "dining",
    sofas: "sofa",
    tables: "table",
    chairs: "chair",
    wardrobes: "wardrobe",
    storage: "wardrobe",
    accessories: "accessory",
    tv: "tv",
    kitchen: "kitchen",
  };
  return scenes[key] ?? "living";
};

type ProductTextField = "name" | "description";
export type Localized = { text: string; lang: Locale; fallback: boolean };

/** Uses requested language, English, the other language, then slug for names. */
export function pickField(product: Product, field: ProductTextField, locale: Locale): Localized | null {
  const order: Locale[] = [locale, "en", ...(["am", "ti"] as Locale[]).filter((language) => language !== locale)];
  for (const language of order) {
    const value = product[`${field}_${language}` as keyof Product];
    if (typeof value === "string" && value.trim()) {
      return { text: value.trim(), lang: language, fallback: language !== locale };
    }
  }
  return field === "name" ? { text: product.slug, lang: "en", fallback: true } : null;
}

export function localizeProduct(product: Product, locale: Locale) {
  return {
    name: pickField(product, "name", locale) as Localized,
    description: pickField(product, "description", locale),
  };
}

export function pickProductSpecification(
  product: Product,
  field: "material" | "color",
  locale: Locale,
): string | undefined {
  const order: Locale[] = [locale, "en", ...(["am", "ti"] as Locale[]).filter((language) => language !== locale)];
  for (const language of order) {
    const value = product[`${field}_${language}` as keyof Product];
    if (typeof value === "string" && value.trim()) return value.trim();
  }
  const legacy = product[field];
  return typeof legacy === "string" && legacy.trim() ? legacy.trim() : undefined;
}
