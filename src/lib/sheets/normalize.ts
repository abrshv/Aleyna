import { categories as fallbackCategories, type CategoryKey } from "@/data/categories";
import type { Product } from "@/data/product-types";
import type { CatalogueCategory } from "./types";

const CATEGORY_KEYS = new Set<string>(fallbackCategories.map((category) => category.key));

export function asRecord(value: unknown): Record<string, unknown> | null {
  return value !== null && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

export function cleanText(value: unknown): string | undefined {
  if (typeof value !== "string" && typeof value !== "number" && typeof value !== "boolean") return undefined;
  const text = String(value).trim();
  return text.length ? text : undefined;
}

export function normalizeBoolean(value: unknown): boolean | undefined {
  if (typeof value === "boolean") return value;
  if (typeof value === "number") return value === 1 ? true : value === 0 ? false : undefined;
  const normalized = cleanText(value)?.toLowerCase();
  if (["true", "yes", "y", "1", "active", "available"].includes(normalized ?? "")) return true;
  if (["false", "no", "n", "0", "inactive", "unavailable"].includes(normalized ?? "")) return false;
  return undefined;
}

export function normalizeOrder(value: unknown, fallback = 999): number {
  const raw = cleanText(value);
  if (!raw) return fallback;
  const parsed = Number(raw.replace(/,/g, ""));
  return Number.isFinite(parsed) ? parsed : fallback;
}

/** Public catalogue photos must be direct HTTPS image URLs. */
export function normalizeImageUrl(value: unknown): string | undefined {
  const raw = cleanText(value);
  if (!raw) return undefined;
  try {
    const url = new URL(raw);
    if (url.protocol !== "https:") return undefined;
    return url.toString();
  } catch {
    return undefined;
  }
}

export function normalizeGallery(value: unknown): string[] {
  const entries = Array.isArray(value)
    ? value
    : typeof value === "string"
      ? value.split(/[|\n;]/)
      : [];
  return [...new Set(entries.map(normalizeImageUrl).filter((url): url is string => Boolean(url)))];
}

function isSafeSlug(value: string | undefined): value is string {
  return Boolean(value && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value));
}

function categoryKey(value: unknown): CategoryKey | undefined {
  const rawKey = cleanText(value)?.toLowerCase();
  // Existing Google Sheets rows may still use the previous Living Room ID.
  // Treat those products and categories as TV Unit until the sheet is migrated.
  const key = rawKey === "living" || rawKey === "living-room" ? "tv-unit" : rawKey;
  return key && CATEGORY_KEYS.has(key) ? (key as CategoryKey) : undefined;
}

export function normalizeProductRow(value: unknown): Product | null {
  const row = asRecord(value);
  if (!row || normalizeBoolean(row.active) !== true) return null;

  const id = cleanText(row.id);
  const slug = cleanText(row.slug)?.toLowerCase();
  const key = categoryKey(row.category_id);
  const name = cleanText(row.name_en);
  if (!id || !isSafeSlug(slug) || !key || !name) return null;

  const materialEn = cleanText(row.material_en);
  const colorEn = cleanText(row.color_en);
  return {
    id,
    slug,
    category: key,
    name_en: name,
    name_am: cleanText(row.name_am),
    name_ti: cleanText(row.name_ti),
    description_en: cleanText(row.description_en),
    description_am: cleanText(row.description_am),
    description_ti: cleanText(row.description_ti),
    mainImage: normalizeImageUrl(row.image_url),
    gallery: normalizeGallery(row.gallery_urls),
    material: materialEn,
    material_en: materialEn,
    material_am: cleanText(row.material_am),
    material_ti: cleanText(row.material_ti),
    color: colorEn,
    color_en: colorEn,
    color_am: cleanText(row.color_am),
    color_ti: cleanText(row.color_ti),
    dimensions: cleanText(row.dimensions),
    featured: normalizeBoolean(row.featured) ?? false,
    available: normalizeBoolean(row.available),
    order: normalizeOrder(row.sort_order),
    sample: false,
  };
}

export function normalizeCategoryRow(value: unknown): CatalogueCategory | null {
  const row = asRecord(value);
  if (!row || normalizeBoolean(row.active) !== true) return null;

  const sourceId = cleanText(row.id)?.toLowerCase();
  const legacyLiving = sourceId === "living" || sourceId === "living-room";
  const key = categoryKey(sourceId);
  const sourceSlug = cleanText(row.slug)?.toLowerCase();
  const slug = legacyLiving ? "tv-unit" : sourceSlug;
  if (!key || !isSafeSlug(slug)) return null;

  const fallback = fallbackCategories.find((category) => category.key === key);
  if (!fallback) return null;

  return {
    id: key,
    key,
    slug,
    scene: fallback.scene,
    name_en: legacyLiving ? "TV Unit" : cleanText(row.name_en),
    name_am: legacyLiving ? "ቲቪ መደርደሪያ" : cleanText(row.name_am),
    name_ti: legacyLiving ? "ናይ ቲቪ መቐመጢ" : cleanText(row.name_ti),
    imageUrl: normalizeImageUrl(row.image_url),
    order: normalizeOrder(row.sort_order),
  };
}

export function normalizeProductRows(rows: unknown[]): Product[] {
  return rows.map(normalizeProductRow).filter((product): product is Product => product !== null)
    .sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
}

export function normalizeCategoryRows(rows: unknown[]): CatalogueCategory[] {
  const selected = new Map<CategoryKey, { category: CatalogueCategory; canonicalId: boolean }>();

  for (const row of rows) {
    const category = normalizeCategoryRow(row);
    if (!category) continue;

    const sourceId = cleanText(asRecord(row)?.id)?.toLowerCase();
    const canonicalId = sourceId === category.key;
    const previous = selected.get(category.key);

    // Prefer the new "tv-unit" row when both it and the old "living" row exist.
    if (!previous || canonicalId || !previous.canonicalId) {
      selected.set(category.key, { category, canonicalId });
    }
  }

  return [...selected.values()].map(({ category }) => category)
    .sort((a, b) => a.order - b.order);
}

export function categoryLabel(
  category: CatalogueCategory,
  locale: "en" | "am" | "ti",
  fallback: string,
): string {
  const translated = category[`name_${locale}`];
  return translated?.trim() || category.name_en?.trim() || fallback;
}
