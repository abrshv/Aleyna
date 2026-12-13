import type { Locale } from "@/i18n/config";

export type FurnitureDesignCategory = "living" | "sofas" | "bedroom" | "dining" | "storage";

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

type Row = Record<string, unknown>;
type ApiPayload = {
  success?: unknown;
  message?: unknown;
  updatedAt?: unknown;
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
    en: en,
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

function splitOptions(value: unknown): string[] {
  const text = cleanText(value);
  if (!text) return [];
  return [...new Set(text.split(/[|,;\n]+/).map((item) => item.trim()).filter(Boolean))];
}

function normalizePrice(value: unknown): number | undefined {
  const text = cleanText(value);
  if (!text) return undefined;
  const parsed = Number(text.replace(/[\s,]/g, ""));
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : undefined;
}

function normalizeOrder(value: unknown): number {
  const parsed = Number(cleanText(value) ?? "");
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : 999999;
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

export function normalizeMadeToOrderRow(value: unknown): FurnitureDesign | null {
  const row = asRecord(value);
  if (!row || !isTrue(row.active) || !isTrue(row.available_for_order)) return null;

  const id = cleanText(row.id);
  const slug = cleanText(row.slug)?.toLowerCase();
  const name = localized(row, "name");
  if (!id || !slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || !name.en) return null;

  const category = localized(row, "category");
  const imageUrl = safeImageUrl(row.image_url);
  const gallery = galleryUrls(row.gallery_urls);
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
    gallery,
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

export function normalizeMadeToOrderRows(rows: unknown[]): FurnitureDesign[] {
  return rows
    .map(normalizeMadeToOrderRow)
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

/** Server-only, no-store fetch so fresh sheet rows are not hidden by a stale Next.js cache. */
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

    const designs = normalizeMadeToOrderRows(payload.madeToOrderDesigns);
    console.info(`[ALEYNA made-to-order] API rows: ${payload.madeToOrderDesigns.length}; valid active designs: ${designs.length}.`);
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
