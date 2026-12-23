import type { MetadataRoute } from "next";
import { business } from "@/config/business";
import { getCatalogueData } from "@/lib/sheets/catalogue";

export const revalidate = 60;

const locales = ["en", "am", "ti"] as const;
const staticPaths = ["", "/collections", "/about", "/custom-made", "/contact"] as const;

function siteOrigin(): string {
  try {
    const configured = new URL(business.siteUrl);
    if (configured.protocol === "https:" || configured.hostname === "localhost") {
      return configured.origin;
    }
  } catch {
    // Use the configured public Netlify site only as a safe fallback.
  }
  return "https://aleyna3.netlify.app";
}

function absoluteUrl(path: string, origin: string): string {
  return new URL(path.startsWith("/") ? path : `/${path}`, `${origin}/`).toString();
}

/**
 * Localized sitemap for the pages and active catalogue records that actually exist.
 * Built-in demonstration products are excluded so sample slugs are not indexed.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const origin = siteOrigin();
  const catalogue = await getCatalogueData();
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const path of staticPaths) {
      entries.push({
        url: absoluteUrl(`/${locale}${path}`, origin),
        changeFrequency: path === "" ? "weekly" : "monthly",
        priority: path === "" ? 1 : path === "/collections" ? 0.9 : 0.65,
      });
    }

    for (const category of catalogue.categories) {
      entries.push({
        url: absoluteUrl(`/${locale}/collections/${category.slug}`, origin),
        changeFrequency: "weekly",
        priority: 0.75,
      });
    }

    for (const product of catalogue.products) {
      if (product.sample) continue;
      entries.push({
        url: absoluteUrl(`/${locale}/collections/${product.slug}`, origin),
        changeFrequency: "weekly",
        priority: product.featured ? 0.8 : 0.7,
      });
    }
  }

  return entries;
}
