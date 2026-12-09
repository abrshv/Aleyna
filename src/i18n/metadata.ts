import type { Metadata } from "next";
import { business } from "@/config/business";
import { locales, type Locale } from "./config";
import { getDictionary } from "./get-dictionary";

const ogLocale: Record<Locale, string> = { en: "en_US", am: "am_ET", ti: "ti_ET" };

/**
 * Localized metadata for a page. `path` is the locale-less path ("" for home, "/collections", ...).
 * Produces title, description, canonical URL, hreflang alternates (incl. x-default) and Open Graph data.
 */
export function buildMetadata({ locale, path = "", title, description }: { locale: Locale; path?: string; title?: string; description?: string }): Metadata {
  const dict = getDictionary(locale);
  const fullTitle = title ? `${title} | ${dict.meta.siteName}` : dict.meta.title;
  const desc = description ?? dict.meta.description;
  return {
    metadataBase: new URL(business.siteUrl),
    title: fullTitle,
    description: desc,
    alternates: {
      canonical: `/${locale}${path}`,
      languages: { ...Object.fromEntries(locales.map((l) => [l, `/${l}${path}`])), "x-default": `/en${path}` },
    },
    openGraph: {
      title: fullTitle, description: desc, siteName: dict.meta.siteName, type: "website",
      locale: ogLocale[locale], alternateLocale: locales.filter((l) => l !== locale).map((l) => ogLocale[l]),
      url: `/${locale}${path}`,
    },
  };
}
