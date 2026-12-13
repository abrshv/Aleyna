import type { Locale } from "@/i18n/config";
import type { FurnitureDesign, FurnitureDesignCategory } from "@/data/furniture-designs";
import {
  asRecord,
  cleanText,
  normalizeBoolean,
  normalizeGallery,
  normalizeImageUrl,
  normalizeOrder,
  normalizePrice,
} from "./normalize";

function localized(row: Record<string, unknown>, field: string): Record<Locale, string> {
  const en = cleanText(row[`${field}_en`]) ?? "";
  const am = cleanText(row[`${field}_am`]) ?? en;
  const ti = cleanText(row[`${field}_ti`]) ?? en;
  return { en, am, ti };
}

function categoryFilter(value: string): FurnitureDesignCategory | undefined {
  const normalized = value.trim().toLowerCase().replace(/[_-]+/g, " ");
  if (/sofa|couch|sectional|settee/.test(normalized)) return "sofas";
  if (/living|lounge|sitting/.test(normalized)) return "living";
  if (/bed|bedroom|sleep/.test(normalized)) return "bedroom";
  if (/dining|dinner|table/.test(normalized)) return "dining";
  if (/storage|wardrobe|closet|cabinet|cupboard/.test(normalized)) return "storage";
  return undefined;
}

function splitOptions(value: unknown): string[] {
  const text = cleanText(value);
  if (!text) return [];
  return [...new Set(text.split(/[|,;\n]/).map((item) => item.trim()).filter(Boolean))];
}

function isSafeSlug(value: string): boolean {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
}

export function normalizeFurnitureDesignRow(value: unknown): FurnitureDesign | null {
  const row = asRecord(value);
  if (!row) return null;

  // Fail closed even though Apps Script already filters active/orderable rows.
  if (normalizeBoolean(row.active) !== true) return null;
  if (normalizeBoolean(row.available_for_order) !== true) return null;

  const id = cleanText(row.id);
  const slug = cleanText(row.slug)?.toLowerCase();
  const name = localized(row, "name");
  if (!id || !slug || !isSafeSlug(slug) || !name.en) return null;

  const category = localized(row, "category");
  const imageUrl = normalizeImageUrl(row.image_url);
  const priceType = cleanText(row.price_type)?.toLowerCase() === "fixed" ? "fixed" : "quote";

  return {
    id,
    slug,
    code: id,
    category,
    categoryFilter: categoryFilter(category.en),
    name,
    description: localized(row, "description"),
    imageUrl,
    gallery: normalizeGallery(row.gallery_urls),
    material: localized(row, "material"),
    color: localized(row, "color"),
    dimensions: cleanText(row.dimensions) ?? "",
    customizationOptions: splitOptions(row.customization_options),
    priceType,
    priceEtb: normalizePrice(row.price_etb),
    leadTime: localized(row, "lead_time"),
    order: normalizeOrder(row.sort_order),
  };
}

export function normalizeFurnitureDesignRows(rows: unknown[]): FurnitureDesign[] {
  return rows
    .map(normalizeFurnitureDesignRow)
    .filter((design): design is FurnitureDesign => design !== null)
    .sort((a, b) => a.order - b.order || a.name.en.localeCompare(b.name.en));
}
