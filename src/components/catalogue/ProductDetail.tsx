import Link from "next/link";
import { Phone } from "lucide-react";
import { telHref, whatsappHref } from "@/config/business";
import type { Product } from "@/data/product-types";
import { categoryScene, localizeProduct, pickProductSpecification } from "@/data/product-utils";
import type { CatalogueCategory } from "@/lib/sheets/types";
import { categoryLabel } from "@/lib/sheets/normalize";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/locales/en";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ProductGallery } from "./ProductGallery";

export function ProductDetail({ product, locale, dict, category }: { product: Product; locale: Locale; dict: Dictionary; category?: CatalogueCategory }) {
  const { product: p, featured: f, categories } = dict;
  const { name, description } = localizeProduct(product, locale);
  const categoryName = category ? categoryLabel(category, locale, categories[product.category]) : categories[product.category];
  const wa = whatsappHref(`${f.inquiryText} ${name.text}`);
  const tel = telHref();
  const material = pickProductSpecification(product, "material", locale);
  const color = pickProductSpecification(product, "color", locale);
  const specs = [
    [p.material, material], [p.color, color], [p.dimensions, product.dimensions],
    [p.availability, product.available === undefined ? undefined : product.available ? p.available : p.unavailable],
  ].filter((spec): spec is [string, string] => Boolean(spec[1]));
  return (
    <section className="mx-auto grid max-w-site gap-10 px-5 py-10 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-16">
      <div className="relative">
        <ProductGallery key={product.id} product={product} scene={categoryScene(product.category)} alt={name.text} />
        {product.sample && <span className="absolute left-4 top-4 bg-walnut px-3 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-white">{f.sampleTag}</span>}
      </div>
      <div>
        <Link href={`/${locale}/collections`} className="text-xs font-semibold uppercase tracking-[0.16em] text-charcoal/70 underline-offset-4 hover:text-brand hover:underline">← {p.backToCollection}</Link>
        <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-walnut">{categoryName}</p>
        <h1 lang={name.lang} className="mt-2 font-display text-4xl font-medium leading-tight sm:text-5xl">{name.text}</h1>
        <p className="mt-4 text-xl text-brand-dark">{product.priceEtb !== undefined ? `${f.currency} ${product.priceEtb.toLocaleString("en-US")}` : f.priceOnRequest}</p>
        <h2 className="mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-charcoal">{p.description}</h2>
        <p lang={description?.lang} className="mt-3 max-w-prose leading-relaxed text-charcoal/80">{description?.text ?? p.noDescription}</p>
        {specs.length > 0 && (
          <dl className="mt-8 divide-y divide-stone border-y border-stone text-sm">
            {specs.map(([label, value]) => <div key={label} className="grid grid-cols-[8rem_1fr] gap-4 py-3"><dt className="text-charcoal/60">{label}</dt><dd>{value}</dd></div>)}
          </dl>
        )}
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          {wa ? <ButtonLink href={wa} external>{p.inquire}</ButtonLink> : <ButtonLink href={`/${locale}/contact`}>{p.inquire}</ButtonLink>}
          {tel && <ButtonLink href={tel} variant="outline"><Phone className="h-4 w-4" aria-hidden="true" />{p.call}</ButtonLink>}
        </div>
        {product.sample && <p className="mt-8 border-l-2 border-walnut pl-4 text-sm text-charcoal/70">{f.sampleNotice}</p>}
      </div>
    </section>
  );
}
