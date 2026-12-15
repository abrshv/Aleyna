import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCatalogueData } from "@/data/catalogue";
import { localizeProduct } from "@/data/product-utils";
import { isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildMetadata } from "@/i18n/metadata";
import { categoryLabel } from "@/lib/sheets/normalize";
import { CatalogueView } from "@/components/catalogue/CatalogueView";
import { ProductDetail } from "@/components/catalogue/ProductDetail";

type Props = { params: Promise<{ locale: string; slug: string }> };

/** A route serves both category pages (/collections/sofas) and product pages (/collections/product-slug). */
export async function generateStaticParams() {
  const { products, categories } = await getCatalogueData();
  const slugs = [...categories.map((category) => category.slug), ...products.map((product) => product.slug)];
  return locales.flatMap((locale) => slugs.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  const data = await getCatalogueData();
  const category = data.categories.find((item) => item.slug === slug);
  if (category) {
    return buildMetadata({ locale, path: `/collections/${slug}`, title: categoryLabel(category, locale, dict.categories[category.key]), description: dict.catalogue.subtitle });
  }
  const product = data.products.find((item) => item.slug === slug);
  if (!product) return {};
  const { name, description } = localizeProduct(product, locale);
  return buildMetadata({ locale, path: `/collections/${slug}`, title: name.text, description: description?.text ?? dict.product.noDescription });
}

export default async function CollectionSlugPage({ params }: Props) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const data = await getCatalogueData();
  const category = data.categories.find((item) => item.slug === slug);
  if (category) return <CatalogueView locale={locale} dict={dict} active={category.key} />;
  const product = data.products.find((item) => item.slug === slug);
  if (!product) notFound();

  const productCategory = data.categories.find((item) => item.key === product.category);
  const relatedCandidates = [
    ...data.products.filter((item) => item.category === product.category),
    ...data.products.filter((item) => item.category !== product.category),
  ];
  // Exclude the current product even if the sheet contains a duplicate row
  // with a different ID or slug. Then keep only one card per product identity.
  const normalizeIdentity = (value?: string) => value?.trim().toLocaleLowerCase().replace(/\\s+/g, " ") ?? "";
  const currentName = normalizeIdentity(product.name_en);
  const currentImage = normalizeIdentity(product.mainImage);
  const seenRelatedIds = new Set<string>([product.id]);
  const seenRelatedSlugs = new Set<string>([product.slug]);
  const seenRelatedNames = new Set<string>(currentName ? [currentName] : []);
  const relatedProducts = relatedCandidates.filter((item) => {
    const name = normalizeIdentity(item.name_en);
    const image = normalizeIdentity(item.mainImage);
    if (
      seenRelatedIds.has(item.id) ||
      seenRelatedSlugs.has(item.slug) ||
      (name && seenRelatedNames.has(name)) ||
      (currentImage && image === currentImage)
    ) return false;

    seenRelatedIds.add(item.id);
    seenRelatedSlugs.add(item.slug);
    if (name) seenRelatedNames.add(name);
    return true;
  }).slice(0, 4);

  return (
    <ProductDetail
      product={product}
      locale={locale}
      dict={dict}
      category={productCategory}
      relatedProducts={relatedProducts}
      categories={data.categories}
    />
  );
}
