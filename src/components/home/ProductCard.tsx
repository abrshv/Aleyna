import Link from "next/link";
import { business, whatsappHref } from "@/config/business";
import type { Product } from "@/data/product-types";
import { categoryScene, localizeProduct } from "@/data/product-utils";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/locales/en";
import { phase5Labels } from "@/locales/phase5";
import { absoluteProductUrl, buildProductInquiryMessage } from "@/lib/product-inquiry";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SitePhoto } from "@/components/ui/SitePhoto";

export function ProductCard({ product, locale, dict, categoryName }: { product: Product; locale: Locale; dict: Dictionary; categoryName?: string }) {
  const { featured: f, categories } = dict;
  const labels = phase5Labels[locale].product;
  const name = localizeProduct(product, locale).name;
  const detail = `/${locale}/collections/${product.slug}`;
  const absoluteDetail = absoluteProductUrl(detail, business.siteUrl);
  const message = buildProductInquiryMessage({
    intro: f.inquiryText,
    productLabel: labels.inquiryProduct,
    urlLabel: labels.inquiryUrl,
    request: labels.inquiryRequest,
  }, name.text, absoluteDetail);
  const wa = whatsappHref(message);
  const btn = "!px-4 !py-3 !text-[0.68rem] whitespace-nowrap max-[479px]:flex-1";

  return (
    <article className="group flex h-full flex-col bg-white ring-1 ring-stone transition-shadow duration-300 hover:shadow-[0_18px_40px_-20px_rgba(41,39,36,0.35)]">
      <Link href={detail} tabIndex={-1} aria-hidden="true" className="relative block overflow-hidden">
        <SitePhoto slot={`product-${product.id}`} src={product.mainImage} alt={name.text} scene={categoryScene(product.category)} sizes="(min-width:1024px) 300px, 50vw" className="aspect-[4/5] transition-transform duration-700 group-hover:scale-[1.04]" />
        {product.sample && <span className="absolute left-3 top-3 bg-walnut px-2.5 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-white">{f.sampleTag}</span>}
      </Link>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-walnut">{categoryName ?? categories[product.category]}</p>
        <h3 lang={name.lang} className="mt-1.5 font-display text-lg leading-snug text-charcoal sm:text-xl">{name.text}</h3>
        <p className="mt-2 text-sm text-charcoal/70">{product.priceEtb !== undefined ? `${f.currency} ${product.priceEtb.toLocaleString("en-US")}` : f.priceOnRequest}</p>
        <div className="mt-auto flex flex-col gap-2 pt-5 max-[479px]:flex-row">
          <ButtonLink href={detail} variant="outline" className={btn}>{f.viewDetails}</ButtonLink>
          {wa ? <ButtonLink href={wa} external className={btn}>{f.inquire}</ButtonLink> : <ButtonLink href={`/${locale}/contact`} className={btn}>{f.inquire}</ButtonLink>}
        </div>
        {!wa && <p className="mt-2 text-xs leading-relaxed text-charcoal/60">{labels.whatsappNotConfigured}</p>}
      </div>
    </article>
  );
}
