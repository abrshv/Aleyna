import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { categories } from "@/data/categories";
import { getProductBySlug, getProducts, localizeProduct } from "@/data/products";
import { isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildMetadata } from "@/i18n/metadata";
import { CatalogueView } from "@/components/catalogue/CatalogueView";
import { ProductDetail } from "@/components/catalogue/ProductDetail";

type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateStaticParams() {
  const products = await getProducts();
  const slugs = [...categories.map((c) => c.slug), ...products.map((p) => p.slug)];
  return locales.flatMap((locale) => slugs.map((slug) => ({ locale, slug })));
}

/** One route serves both category pages (/collections/sofas) and product pages (/collections/sample-sofa). */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  const cat = categories.find((c) => c.slug === slug);
  if (cat) return buildMetadata({ locale, path: `/collections/${slug}`, title: dict.categories[cat.key], description: dict.catalogue.subtitle });
  const product = await getProductBySlug(slug);
  if (!product) return {};
  const { name, description } = localizeProduct(product, locale);
  return buildMetadata({ locale, path: `/collections/${slug}`, title: name.text, description: description?.text ?? dict.product.noDescription });
}

export default async function CollectionSlugPage({ params }: Props) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const cat = categories.find((c) => c.slug === slug);
  if (cat) return <CatalogueView locale={locale} dict={dict} active={cat.key} />;
  const product = await getProductBySlug(slug);
  if (!product) notFound();
  return <ProductDetail product={product} locale={locale} dict={dict} />;
}
