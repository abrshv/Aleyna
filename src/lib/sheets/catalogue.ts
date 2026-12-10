import { categories as localCategories } from "@/data/categories";
import { sampleProducts } from "@/data/sample-products";
import { normalizeCategoryRows, normalizeProductRows, asRecord } from "./normalize";
import type { AppsScriptPayload, CatalogueCategory, CatalogueData } from "./types";

const REVALIDATE_SECONDS = 300;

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

function getEndpoint(): string | null {
  const configured = process.env.GOOGLE_SHEETS_WEB_APP_URL?.trim();
  if (!configured) return null;
  const url = new URL(configured);
  if (url.protocol !== "https:") throw new Error("GOOGLE_SHEETS_WEB_APP_URL must use HTTPS.");
  return url.toString();
}

/**
 * One server-side fetch for both tabs. The public Apps Script endpoint returns only catalogue
 * fields; Next.js caches it for five minutes. Any configuration/network/schema failure uses
 * the existing local demonstration data instead of taking the website down.
 */
export async function getCatalogueData(): Promise<CatalogueData> {
  try {
    const endpoint = getEndpoint();
    if (!endpoint) return fallbackData();

    const response = await fetch(endpoint, {
      headers: { Accept: "application/json" },
      next: { revalidate: REVALIDATE_SECONDS, tags: ["aleyna-catalogue"] },
    });
    if (!response.ok) throw new Error(`Google Sheets endpoint returned HTTP ${response.status}.`);

    const payloadValue: unknown = await response.json();
    // Apps Script may be consumed through a wrapper that serializes its single response as [object].
    // Accept the documented object response and the one-item array format returned by some deployments.
    const payloadCandidate = Array.isArray(payloadValue) ? payloadValue[0] : payloadValue;
    const payload = asRecord(payloadCandidate) as (AppsScriptPayload & Record<string, unknown>) | null;
    if (!payload || payload.success !== true || !Array.isArray(payload.products) || !Array.isArray(payload.categories)) {
      throw new Error("Google Sheets endpoint returned an invalid catalogue response.");
    }

    const sheetCategories = normalizeCategoryRows(payload.categories);
    const categories = sheetCategories.length ? sheetCategories : localCategoryFallback();
    const visibleCategoryKeys = new Set(categories.map((category) => category.key));
    const products = normalizeProductRows(payload.products).filter((product) => visibleCategoryKeys.has(product.category));
    return {
      products,
      categories,
      source: "google-sheets",
      updatedAt: typeof payload.updatedAt === "string" ? payload.updatedAt : undefined,
    };
  } catch (error) {
    console.error("[ALEYNA catalogue] Using local sample data because the Sheets feed is unavailable.", error);
    return fallbackData();
  }
}

export async function getCatalogueCategories(): Promise<CatalogueCategory[]> {
  return (await getCatalogueData()).categories;
}
