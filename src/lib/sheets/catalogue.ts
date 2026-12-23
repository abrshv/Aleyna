import { unstable_cache } from "next/cache";
import type { RowDataPacket } from "mysql2/promise";
import { categories as localCategories } from "@/data/categories";
import { sampleProducts } from "@/data/sample-products";
import { getMysqlPool } from "@/lib/mysql";
import { normalizeCategoryRows, normalizeProductRows } from "./normalize";
import type { CatalogueCategory, CatalogueData } from "./types";

const REVALIDATE_SECONDS = 60;

type DatabaseRow = Record<string, unknown>;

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

/**
 * Public-facing product fields only.
 * price_etb is intentionally not selected; it remains private in MySQL.
 */
const loadCatalogueRows = unstable_cache(
  async (): Promise<{ products: DatabaseRow[]; categories: DatabaseRow[]; updatedAt: string }> => {
    const pool = getMysqlPool();
    const [productRows] = await pool.query<RowDataPacket[]>(`
      SELECT
        id, slug, name_en, name_am, name_ti, category_id,
        description_en, description_am, description_ti,
        image_url, gallery_urls,
        material_en, material_am, material_ti,
        color_en, color_am, color_ti, dimensions,
        featured, available, active, sort_order
      FROM products
      WHERE active = 1
      ORDER BY sort_order ASC, name_en ASC
    `);

    const [categoryRows] = await pool.query<RowDataPacket[]>(`
      SELECT id, slug, name_en, name_am, name_ti, image_url, active, sort_order
      FROM categories
      WHERE active = 1
      ORDER BY sort_order ASC, name_en ASC
    `);

    return {
      products: productRows.map((row) => ({ ...row })),
      categories: categoryRows.map((row) => ({ ...row })),
      updatedAt: new Date().toISOString(),
    };
  },
  ["aleyna-mysql-catalogue-v1"],
  { revalidate: REVALIDATE_SECONDS, tags: ["aleyna-catalogue"] },
);

/** Ready-stock catalogue loaded from the hosting MySQL database. */
export async function getCatalogueData(): Promise<CatalogueData> {
  try {
    const rows = await loadCatalogueRows();
    const categories = normalizeCategoryRows(rows.categories);
    const visibleCategoryKeys = new Set(categories.map((category) => category.key));
    const products = normalizeProductRows(rows.products).filter((product) =>
      visibleCategoryKeys.has(product.category),
    );

    return {
      products,
      categories,
      source: "mysql",
      updatedAt: rows.updatedAt,
    };
  } catch (error) {
    console.error("[ALEYNA catalogue] MySQL catalogue unavailable; using local sample data.", error);
    return fallbackData();
  }
}

export async function getCatalogueCategories(): Promise<CatalogueCategory[]> {
  return (await getCatalogueData()).categories;
}
