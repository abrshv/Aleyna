import { categories as localCategories, type CategoryKey } from "@/data/categories";
import { sampleProducts } from "@/data/sample-products";
import type { FurnitureDesign } from "@/data/furniture-designs";
import { normalizeFurnitureDesignRows } from "./furniture-designs";
import { normalizeCategoryRows, normalizeProductRows, asRecord } from "./normalize";
import type { AppsScriptPayload, CatalogueCategory, CatalogueData } from "./types";

const REVALIDATE_SECONDS = 300;

type PublicPayload = AppsScriptPayload & Record<string, unknown>;

function localCategoryFallback(): CatalogueCategory[] {
  return localCategories.map((category, index) => ({
    ...category,
    id: category.key,
    order: index + 1,
  }));
}

function fallbackData(): CatalogueData {
  return {
    products: [...sampleProducts].sort((a, b) => (a.order ?? 999) - (b.order ?? 999)),
    categories: localCategoryFallback(),
    source: "sample",
  };
}

/** Keep the two requested collection routes available while the live sheet is being updated. */
function ensureRequiredCollections(categories: CatalogueCategory[]): CatalogueCategory[] {
  const byKey = new Map(categories.map((category) => [category.key, category]));
  const fallbackByKey = new Map(localCategoryFallback().map((category) => [category.key, category]));

  const requiredKeys: CategoryKey[] = ["tv-unit", "kitchen"];
  for (const key of requiredKeys) {
    if (!byKey.has(key)) {
      const fallback = fallbackByKey.get(key);
      if (fallback) byKey.set(key, fallback);
    }
  }

  return [...byKey.values()].sort((a, b) => a.order - b.order);
}

function getEndpoint(): string | null {
  const configured = process.env.GOOGLE_SHEETS_WEB_APP_URL?.trim();
  if (!configured) return null;
  const url = new URL(configured);
  if (url.protocol !== "https:") throw new Error("GOOGLE_SHEETS_WEB_APP_URL must use HTTPS.");
  return url.toString();
}

/** Shared, server-only read of the public Apps Script JSON feed. */
async function fetchPublicPayload(): Promise<PublicPayload> {
  const endpoint = getEndpoint();
  if (!endpoint) throw new Error("GOOGLE_SHEETS_WEB_APP_URL is not configured.");

  const response = await fetch(endpoint, {
    headers: { Accept: "application/json" },
    next: { revalidate: REVALIDATE_SECONDS, tags: ["aleyna-catalogue"] },
  });
  if (!response.ok) {
    throw new Error(`Google Sheets endpoint returned HTTP ${response.status}.`);
  }

  const payloadValue: unknown = await response.json();
  // Accept both the normal Apps Script object and one-item wrapper arrays.
  const payloadCandidate = Array.isArray(payloadValue) ? payloadValue[0] : payloadValue;
  const payload = asRecord(payloadCandidate) as PublicPayload | null;
  if (!payload || payload.success !== true) {
    throw new Error("Google Sheets endpoint returned an unsuccessful or invalid response.");
  }
  return payload;
}

/** Existing ready-stock catalogue. Keeps the existing local product fallback. */
export async function getCatalogueData(): Promise<CatalogueData> {
  try {
    const payload = await fetchPublicPayload();
    if (!Array.isArray(payload.products) || !Array.isArray(payload.categories)) {
      throw new Error("Google Sheets endpoint is missing products or categories arrays.");
    }

    const sheetCategories = normalizeCategoryRows(payload.categories);
<<<<<<< HEAD
    // TV Unit replaces the old Living Room collection; Kitchen is always included.
    // These two required collections remain available even before the live sheet is migrated.
    const categories = ensureRequiredCollections(sheetCategories);
=======
    const categories = sheetCategories.length ? sheetCategories : localCategoryFallback();
>>>>>>> 1a12798 (logo update with language change)
    const visibleCategoryKeys = new Set(categories.map((category) => category.key));
    const products = normalizeProductRows(payload.products).filter((product) => visibleCategoryKeys.has(product.category));

    return {
      products,
      categories,
      source: "google-sheets",
      updatedAt: typeof payload.updatedAt === "string" ? payload.updatedAt : undefined,
    };
  } catch (error) {
    console.error("[ALEYNA catalogue] Using local sample product data because the Sheets feed is unavailable.", error);
    return fallbackData();
  }
}

/**
 * Made-to-order designs are sourced ONLY from the MadeToOrderDesigns worksheet.
 * There is deliberately no hardcoded design fallback: an empty sheet means no designs render.
 */
export async function getMadeToOrderDesigns(): Promise<FurnitureDesign[]> {
  try {
    const payload = await fetchPublicPayload();
    if (!Array.isArray(payload.madeToOrderDesigns)) {
      console.error("[ALEYNA designs] API response has no madeToOrderDesigns array. Check Apps Script deployment and worksheet headers.");
      return [];
    }
    return normalizeFurnitureDesignRows(payload.madeToOrderDesigns);
  } catch (error) {
    console.error("[ALEYNA designs] Could not load MadeToOrderDesigns from Google Sheets. No sample designs will be shown.", error);
    return [];
  }
}

export async function getMadeToOrderDesignBySlug(slug: string): Promise<FurnitureDesign | null> {
  const designs = await getMadeToOrderDesigns();
  return designs.find((design) => design.slug === slug) ?? null;
}

export async function getCatalogueCategories(): Promise<CatalogueCategory[]> {
  return (await getCatalogueData()).categories;
}
