import type { CategoryKey } from "@/data/categories";
import type { Locale } from "@/i18n/config";
import { normalizeCategoryRows } from "./normalize";
import { getCatalogueCategories } from "./catalogue";
import type { CatalogueCategory } from "./types";

export type FurnitureDesignCategory = CategoryKey;

export type FurnitureDesign = {
  id: string;
  slug: string;
  code: string;
  categoryFilter?: FurnitureDesignCategory;
  name: Record<Locale, string>;
  description: Record<Locale, string>;
  imageUrl?: string;
  gallery: string[];
  material: Record<Locale, string>;
  color: Record<Locale, string>;
  dimensions: Record<Locale, string>;
  leadTime: Record<Locale, string>;
  order: number;
};

type Row = Record<string, unknown>;
type ApiPayload = {
  success?: unknown;
  message?: unknown;
  updatedAt?: unknown;
  categories?: unknown;
  madeToOrderDesigns?: unknown;
};

function asRecord(value: unknown): Row | null {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return null;
  return value as Row;
}

function cleanText(value: unknown): string | undefined {
  if (value === null || value === undefined) return undefined;
  const text = String(value).trim();
  return text.length ? text : undefined;
}

function isTrue(value: unknown): boolean {
  if (value === true) return true;
  const normalized = String(value ?? "").trim().toLowerCase();
  return ["true", "yes", "y", "1", "active", "available"].includes(normalized);
}

function localized(row: Row, field: string): Record<Locale, string> {
  const en = cleanText(row[`${field}_en`]) ?? "";
  return {
    en,
    am: cleanText(row[`${field}_am`]) ?? en,
    ti: cleanText(row[`${field}_ti`]) ?? en,
  } as Record<Locale, string>;
}

function safeImageUrl(value: unknown): string | undefined {
  const text = cleanText(value);
  if (!text) return undefined;

  // Allow a same-site public asset path, but reject protocol-relative and unsafe URLs.
  if (text.startsWith("/") && !text.startsWith("//")) return text;

  try {
    const url = new URL(text);
    return url.protocol === "https:" ? url.toString() : undefined;
  } catch {
    return undefined;
  }
}

function galleryUrls(value: unknown): string[] {
  const text = cleanText(value);
  if (!text) return [];

  let candidates: unknown[];
  if (text.startsWith("[")) {
    try {
      const parsed: unknown = JSON.parse(text);
      candidates = Array.isArray(parsed) ? parsed : [];
    } catch {
      candidates = text.split(/[|;\n]+/);
    }
  } else {
    candidates = text.split(/[|;\n]+/);
  }

  const urls = candidates
    .map(safeImageUrl)
    .filter((url): url is string => Boolean(url));
  return [...new Set(urls)];
}

function normalizeOrder(value: unknown): number {
  const parsed = Number(cleanText(value) ?? "");
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : 999999;
}

/** Normalize category names, IDs and slugs into comparable labels. */
function categoryToken(value: string): string {
  return value
    .normalize("NFKC")
    .trim()
    .toLocaleLowerCase()
    .replace(/[_-]+/g, " ")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function categoryVariants(value: string): string[] {
  const token = categoryToken(value);
  if (!token) return [];
  const variants = [token];
  // Allow common singular/plural differences such as Sofa/Sofas and Table/Tables.
  if (token.length > 3 && token.endsWith("s")) variants.push(token.slice(0, -1));
  return variants;
}

/**
 * The updated MadeToOrderDesigns worksheet no longer has category columns.
 * Preserve catalogue filters by deriving a best-effort category from each
 * design name and slug, matched against active Categories worksheet rows.
 */
const CATEGORY_ALIASES: Partial<Record<FurnitureDesignCategory, string[]>> = {
  living: ["living room", "lounge", "sitting room"],
  bedroom: ["bed", "beds", "bedroom", "headboard", "platform bed"],
  dining: ["dining", "dining room", "dining table"],
  sofas: ["sofa", "couch", "sectional", "settee"],
  tables: ["table", "coffee table", "side table"],
  chairs: ["chair", "armchair", "recliner", "stool"],
  wardrobes: ["wardrobe", "closet"],
  storage: ["storage", "cabinet", "cupboard", "shelf", "shelving"],
  tv: ["tv", "television", "media unit"],
  kitchen: ["kitchen"],
  accessories: ["accessory", "accessories", "decor", "decoration"],
};

function containsCategoryTerm(text: string, term: string): boolean {
  const normalizedText = ` ${categoryToken(text)} `;
  return categoryVariants(term).some((variant) => normalizedText.includes(` ${variant} `));
}

function categoryFilter(
  designName: string,
  categories: CatalogueCategory[],
): FurnitureDesignCategory | undefined {
  const searchableName = categoryToken(designName);
  if (!searchableName) return undefined;

  return categories.find((category) => {
    const identifiers = [
      category.key,
      category.id,
      category.slug,
      category.name_en,
      category.name_am,
      category.name_ti,
      ...(CATEGORY_ALIASES[category.key] ?? []),
    ].filter((value): value is string => Boolean(value));

    return identifiers.some((identifier) => containsCategoryTerm(searchableName, identifier));
  })?.key;
}

export function normalizeMadeToOrderRow(
  value: unknown,
  categories: CatalogueCategory[] = [],
): FurnitureDesign | null {
  const row = asRecord(value);
  if (!row || !isTrue(row.active) || !isTrue(row.available_for_order)) return null;

  const id = cleanText(row.id);
  const slug = cleanText(row.slug)?.toLowerCase();
  const name = localized(row, "name");
  if (!id || !slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || !name.en) return null;

  const imageUrl = safeImageUrl(row.image_url);
  const gallery = galleryUrls(row.gallery_urls);
  const dimensions = localized(row, "dimensions");
  const legacyDimensions = cleanText(row.dimensions);
  if (!dimensions.en && !dimensions.am && !dimensions.ti && legacyDimensions) {
    dimensions.en = legacyDimensions;
    dimensions.am = legacyDimensions;
    dimensions.ti = legacyDimensions;
  }

  return {
    id,
    slug,
    code: id,
    categoryFilter: categoryFilter(`${slug} ${name.en}`, categories),
    name,
    description: localized(row, "description"),
    imageUrl,
    gallery,
    material: localized(row, "material"),
    color: localized(row, "color"),
    dimensions,
    leadTime: localized(row, "lead_time"),
    order: normalizeOrder(row.sort_order),
  };
}

export function normalizeMadeToOrderRows(
  rows: unknown[],
  categories: CatalogueCategory[] = [],
): FurnitureDesign[] {
  return rows
    .map((row) => normalizeMadeToOrderRow(row, categories))
    .filter((design): design is FurnitureDesign => design !== null)
    .sort((a, b) => a.order - b.order || a.name.en.localeCompare(b.name.en));
}

function unwrapPayload(value: unknown): ApiPayload | null {
  // The supplied Apps Script response may be a one-element array wrapper.
  const candidate = Array.isArray(value) ? value[0] : value;
  return asRecord(candidate) as ApiPayload | null;
}

function getEndpoint(): string {
  const endpoint = (
    process.env.GOOGLE_SHEETS_WEB_APP_URL ||
    process.env.GOOGLE_SHEETS_API_URL ||
    ""
  ).trim();
  if (!endpoint) throw new Error("GOOGLE_SHEETS_WEB_APP_URL is not configured in the server environment.");

  const parsed = new URL(endpoint);
  if (parsed.protocol !== "https:") throw new Error("The Google Sheets web-app URL must use HTTPS.");
  return parsed.toString();
}

/** Server-only, no-store fetch. Both design records and their category filters come from the public Sheets feed. */
export async function getMadeToOrderDesigns(): Promise<FurnitureDesign[]> {
  try {
    const response = await fetch(getEndpoint(), {
      method: "GET",
      headers: { Accept: "application/json" },
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(`Google Sheets API returned HTTP ${response.status}.`);
    }

    const raw: unknown = await response.json();
    const payload = unwrapPayload(raw);
    if (!payload || payload.success !== true) {
      const message = cleanText(payload?.message);
      throw new Error(message ?? "Google Sheets API returned an invalid response.");
    }

    if (!Array.isArray(payload.madeToOrderDesigns)) {
      throw new Error("API response is missing the madeToOrderDesigns array.");
    }
    // Older deployed Apps Script versions may not yet include categories in
    // the combined response. Never let that prevent valid made-to-order designs
    // from loading; use the shared catalogue category loader only when absent.
    const categories = Array.isArray(payload.categories)
      ? normalizeCategoryRows(payload.categories)
      : await getCatalogueCategories();
    const designs = normalizeMadeToOrderRows(payload.madeToOrderDesigns, categories);
    console.info(`[ALEYNA made-to-order] API rows: ${payload.madeToOrderDesigns.length}; active categories: ${categories.length}; valid active designs: ${designs.length}.`);
    return designs;
  } catch (error) {
    console.error("[ALEYNA made-to-order] Could not load designs from Google Sheets.", error);
    return [];
  }
}

export async function getMadeToOrderDesignBySlug(slug: string): Promise<FurnitureDesign | null> {
  const safeSlug = slug.trim().toLowerCase();
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(safeSlug)) return null;
  const designs = await getMadeToOrderDesigns();
  return designs.find((design) => design.slug === safeSlug) ?? null;
}
