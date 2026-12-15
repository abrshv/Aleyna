import Link from "next/link";
import { Phone } from "lucide-react";
import { business, telHref, whatsappHref } from "@/config/business";
import type { Product } from "@/data/product-types";
import { categoryScene, localizeProduct, pickProductSpecification } from "@/data/product-utils";
import type { CatalogueCategory } from "@/lib/sheets/types";
import { categoryLabel } from "@/lib/sheets/normalize";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/locales/en";
import { phase5Labels } from "@/locales/phase5";
import { absoluteProductUrl, buildProductInquiryMessage } from "@/lib/product-inquiry";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ProductCard } from "@/components/home/ProductCard";
import { ProductGallery } from "./ProductGallery";

export function ProductDetail({
  product,
  locale,
  dict,
  category,
  relatedProducts = [],
  categories = [],
}: {
  product: Product;
  locale: Locale;
  dict: Dictionary;
  category?: CatalogueCategory;
  relatedProducts?: Product[];
  categories?: CatalogueCategory[];
}) {
  const { product: p, featured: f, categories: categoryDictionary } = dict;
  const labels = phase5Labels[locale].product;
  // Keep the current item and duplicate catalogue rows out of recommendations,
  // even when a caller passes an unfiltered relatedProducts list.
  const seenRelatedIds = new Set<string>([product.id]);
  const seenRelatedSlugs = new Set<string>([product.slug]);
  const visibleRelatedProducts = relatedProducts.filter((item) => {
    if (seenRelatedIds.has(item.id) || seenRelatedSlugs.has(item.slug)) return false;
    seenRelatedIds.add(item.id);
    seenRelatedSlugs.add(item.slug);
    return true;
  }).slice(0, 4);
  const { name, description } = localizeProduct(product, locale);
  const categoryName = category ? categoryLabel(category, locale, categoryDictionary[product.category]) : categoryDictionary[product.category];
  const detailPath = `/${locale}/collections/${product.slug}`;
  const absoluteDetail = absoluteProductUrl(detailPath, business.siteUrl);
  const waMessage = buildProductInquiryMessage({
    intro: f.inquiryText,
    productLabel: labels.inquiryProduct,
    urlLabel: labels.inquiryUrl,
    request: labels.inquiryRequest,
  }, name.text, absoluteDetail);
  const wa = whatsappHref(waMessage);
  const tel = telHref();
  const material = pickProductSpecification(product, "material", locale);
  const color = pickProductSpecification(product, "color", locale);
  const specs = [
    [p.material, material],
    [p.color, color],
    [p.dimensions, product.dimensions],
    [p.availability, product.available === undefined ? undefined : product.available ? p.available : p.unavailable],
  ].filter((spec): spec is [string, string] => Boolean(spec[1]));

  return (
    <>
      <section className="mx-auto grid max-w-site items-stretch gap-10 px-5 py-10 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-16">
        <div className="relative min-w-0 lg:h-full">
          <ProductGallery key={product.id} product={product} scene={categoryScene(product.category)} alt={name.text} />
          {product.sample && <span className="absolute left-4 top-4 bg-walnut px-3 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-white">{f.sampleTag}</span>}
        </div>
        <div className="flex flex-col">
          <Link href={`/${locale}/collections`} className="text-xs font-semibold uppercase tracking-[0.16em] text-charcoal/70 underline-offset-4 hover:text-brand hover:underline">← {p.backToCollection}</Link>
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-walnut">{categoryName}</p>
          <h1 lang={name.lang} className="mt-2 font-display text-4xl font-medium leading-tight sm:text-5xl">{name.text}</h1>
          <h2 className="mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-charcoal">{p.description}</h2>
          <p lang={description?.lang} className="mt-3 max-w-prose leading-relaxed text-charcoal/80">{description?.text ?? p.noDescription}</p>
          {specs.length > 0 && (
            <dl className="mt-8 divide-y divide-stone border-y border-stone text-sm">
              {specs.map(([label, value]) => <div key={label} className="grid grid-cols-[8rem_1fr] gap-4 py-3"><dt className="text-charcoal/60">{label}</dt><dd>{value}</dd></div>)}
            </dl>
          )}
          {!wa && <p className="mt-3 text-sm leading-relaxed text-charcoal/65" role="note">{labels.whatsappNotConfigured}</p>}
          {product.sample && <p className="mt-8 border-l-2 border-walnut pl-4 text-sm text-charcoal/70">{f.sampleNotice}</p>}
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            {wa ? <ButtonLink href={wa} external>{p.inquire}</ButtonLink> : <ButtonLink href={`/${locale}/contact`}>{p.inquire}</ButtonLink>}
            {tel && <ButtonLink href={tel} variant="outline"><Phone className="h-4 w-4" aria-hidden="true" />{p.call}</ButtonLink>}
          </div>
        </div>
      </section>

      {visibleRelatedProducts.length > 0 && (
        <section className="border-t border-stone bg-ivory py-16 lg:py-20">
          <div className="mx-auto max-w-site px-5 lg:px-8">
            <h2 className="font-display text-3xl font-medium text-charcoal sm:text-4xl">{labels.relatedTitle}</h2>
            <ul className="mt-8 grid grid-cols-1 gap-6 min-[480px]:grid-cols-2 lg:grid-cols-4">
              {visibleRelatedProducts.map((related) => {
                const relatedCategory = categories.find((item) => item.key === related.category);
                return (
                  <li key={related.id}>
                    <ProductCard
                      product={related}
                      locale={locale}
                      dict={dict}
                      categoryName={relatedCategory ? categoryLabel(relatedCategory, locale, categoryDictionary[related.category]) : undefined}
                    />
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
