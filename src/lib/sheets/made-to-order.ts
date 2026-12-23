import { unstable_cache } from "next/cache";
import type { RowDataPacket } from "mysql2/promise";
import type { CategoryKey } from "@/data/categories";
import { getMysqlPool } from "@/lib/mysql";
import type { Locale } from "@/i18n/config";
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
const loadMadeToOrderRows = unstable_cache(
  async (): Promise<Record<string, unknown>[]> => {
    const pool = getMysqlPool();
    const [rows] = await pool.query<RowDataPacket[]>(`
      SELECT
        id, slug,
        name_en, name_am, name_ti,
        description_en, description_am, description_ti,
        image_url, gallery_urls,
        material_en, material_am, material_ti,
        color_en, color_am, color_ti,
        dimensions_en, dimensions_am, dimensions_ti,
        lead_time_en, lead_time_am, lead_time_ti,
        available_for_order, active, sort_order
      FROM made_to_order_designs
      WHERE active = 1 AND available_for_order = 1
      ORDER BY sort_order ASC, name_en ASC
    `);
    return rows.map((row) => ({ ...row }));
  },
  ["aleyna-mysql-made-to-order-v1"],
  { revalidate: 60, tags: ["aleyna-made-to-order", "aleyna-catalogue"] },
);

/** Made-to-order catalogue read directly from MySQL; never falls back to demo designs. */
export async function getMadeToOrderDesigns(): Promise<FurnitureDesign[]> {
  try {
    const [rows, categories] = await Promise.all([
      loadMadeToOrderRows(),
      getCatalogueCategories(),
    ]);
    const designs = normalizeMadeToOrderRows(rows, categories);
    console.info(`[ALEYNA made-to-order] MySQL rows: ${rows.length}; active categories: ${categories.length}; valid orderable designs: ${designs.length}.`);
    return designs;
  } catch (error) {
    console.error("[ALEYNA made-to-order] Could not load designs from MySQL.", error);
    return [];
  }
}

export async function getMadeToOrderDesignBySlug(slug: string): Promise<FurnitureDesign | null> {
  const safeSlug = slug.trim().toLowerCase();
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(safeSlug)) return null;
  const designs = await getMadeToOrderDesigns();
  return designs.find((design) => design.slug === safeSlug) ?? null;
}
