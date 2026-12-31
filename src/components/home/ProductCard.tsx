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

export function ProductCard({ product, locale, dict, categoryName, imageAspect = "portrait" }: { product: Product; locale: Locale; dict: Dictionary; categoryName?: string; imageAspect?: "portrait" | "landscape" }) {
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
  const btn = "!px-2 !py-2 !text-[0.58rem] sm:!px-4 sm:!py-3 sm:!text-[0.68rem] max-w-full whitespace-normal text-center leading-tight";

  return (
    <article className="group flex h-full flex-col bg-white ring-1 ring-stone transition-shadow duration-300 hover:shadow-[0_18px_40px_-20px_rgba(41,39,36,0.35)]">
      <Link href={detail} tabIndex={-1} aria-hidden="true" className="relative block">
        <SitePhoto slot={`product-${product.id}`} src={product.mainImage} alt={name.text} scene={categoryScene(product.category)} sizes="(min-width:1024px) 300px, 50vw" className={imageAspect === "landscape" ? "aspect-[4/3]" : "aspect-[4/5]"} />
        {product.sample && <span className="absolute left-3 top-3 bg-walnut px-2.5 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-white">{f.sampleTag}</span>}
      </Link>
      <div className="flex flex-1 flex-col p-3 sm:p-5">
        <p className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-walnut sm:text-[0.68rem]">{categoryName ?? categories[product.category]}</p>
        <h3 lang={name.lang} className="mt-1.5 font-sans text-[0.8rem] font-medium leading-[1.55] text-charcoal sm:text-[0.9rem] sm:leading-[1.6]">{name.text}</h3>
        <div className="mt-auto flex flex-col items-stretch gap-1.5 pt-4 sm:gap-2 sm:pt-5">
          <ButtonLink href={detail} variant="outline" className={btn}>{f.viewDetails}</ButtonLink>
          {wa ? <ButtonLink href={wa} external className={btn}>{f.inquire}</ButtonLink> : <ButtonLink href={`/${locale}/contact`} className={btn}>{f.inquire}</ButtonLink>}
        </div>
        {!wa && <p className="mt-2 text-xs leading-relaxed text-charcoal/60">{dict.form.status.notConfigured}</p>}
      </div>
    </article>
  );
}
