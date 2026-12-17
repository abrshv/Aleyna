import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Ruler } from "lucide-react";
import { isLocale, type Locale } from "@/i18n/config";
import { buildMetadata } from "@/i18n/metadata";
import { getMadeToOrderDesignBySlug, getMadeToOrderDesigns } from "@/lib/sheets/made-to-order";
import { DesignInquiryForm } from "@/components/designs/DesignInquiryForm";
import { DesignCard } from "@/components/designs/DesignCard";
import { furnitureDesignCopy } from "@/data/furniture-design-copy";

export const dynamic = "force-dynamic";
export const dynamicParams = true;

export async function generateStaticParams() {
  const designs = await getMadeToOrderDesigns();
  return designs.map((design) => ({ slug: design.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const design = await getMadeToOrderDesignBySlug(slug);
  if (!design) return {};
  return buildMetadata({
    locale,
    path: `/furniture-designs/${slug}`,
    title: design.name[locale],
    description: design.description[locale],
  });
}

const specificationLabels: Record<Locale, {
  category: string;
  material: string;
  color: string;
  dimensions: string;
  customization: string;
  leadTime: string;
}> = {
  en: { category: "Category", material: "Materials", color: "Colors", dimensions: "Dimensions", customization: "Customization options", leadTime: "Production lead time" },
  am: { category: "ምድብ", material: "ቁሳቁሶች", color: "ቀለሞች", dimensions: "መጠን", customization: "የማበጀት አማራጮች", leadTime: "የማምረቻ ጊዜ" },
  ti: { category: "ምድብ", material: "ንብረት", color: "ሕብርታት", dimensions: "መጠን", customization: "ናይ ምትኽኻል ኣማራጺታት", leadTime: "ግዜ ምህርቲ" },
};

export default async function FurnitureDesignDetailPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();

  const designs = await getMadeToOrderDesigns();
  const design = designs.find((item) => item.slug === slug);
  if (!design) notFound();
  const relatedDesigns = designs
    .filter((item) => item.slug !== design.slug)
    .sort((a, b) => {
      const aSameCategory = Number(Boolean(design.categoryFilter && a.categoryFilter === design.categoryFilter));
      const bSameCategory = Number(Boolean(design.categoryFilter && b.categoryFilter === design.categoryFilter));
      return bSameCategory - aSameCategory || a.order - b.order;
    })
    .slice(0, 4);

  const copy = furnitureDesignCopy[locale];
  const labels = specificationLabels[locale];
  const images = [...new Set([design.imageUrl, ...design.gallery].filter((image): image is string => Boolean(image)))];
  return (
    <div className="bg-ivory py-10 sm:py-14">
      <div className="mx-auto max-w-site px-5 lg:px-8">
        <Link href={`/${locale}/furniture-designs`} className="mb-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-charcoal/65 hover:text-brand">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> {copy.backToDesigns}
        </Link>
        <div className="grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
          <div>
            <div data-image-motion="true" className="image-motion-frame relative aspect-[4/3] overflow-hidden bg-stone sm:aspect-[5/4]">
              {images[0] ? (
                <Image src={images[0]} alt={design.name[locale]} fill unoptimized sizes="(max-width: 1024px) 100vw, 55vw" className="image-motion-media object-cover" priority />
              ) : (
                <div className="flex h-full items-center justify-center text-sm text-charcoal/50">{copy.conceptLabel}</div>
              )}
            </div>
            {images.length > 1 && (
              <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-4">
                {images.slice(1).map((image, index) => (
                  <div key={image} data-image-motion="true" className="image-motion-frame relative aspect-[4/3] overflow-hidden bg-stone">
                    <Image src={image} alt={`${design.name[locale]} ${index + 2}`} fill unoptimized sizes="(max-width: 640px) 30vw, 15vw" className="object-cover" />
                  </div>
                ))}
              </div>
            )}
            <div className="mt-5 flex flex-wrap items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-walnut">
              <span className="bg-white px-3 py-2">{copy.conceptLabel}</span>
              <span className="bg-white px-3 py-2">{copy.madeToOrder}</span>
            </div>
            <h1 className="mt-5 font-display text-3xl leading-tight text-charcoal sm:text-4xl">{design.name[locale]}</h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-charcoal/70">{design.description[locale]}</p>
            <div className="mt-8 border-t border-charcoal/15 pt-6">
              <div className="flex items-center gap-3">
                <Ruler className="h-5 w-5 text-brand" aria-hidden="true" />
                <h2 className="font-display text-xl text-charcoal">{copy.specificationsTitle}</h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/65">{copy.specificationsText}</p>
              <dl className="mt-5 grid gap-4 sm:grid-cols-2">
                {[
                  [labels.category, design.category[locale]],
                  [labels.material, design.material[locale]],
                  [labels.color, design.color[locale]],
                  [labels.dimensions, design.dimensions],
                  [labels.customization, design.customizationOptions.join(", ")],
                  [labels.leadTime, design.leadTime[locale]],
                ].filter((entry) => Boolean(entry[1])).map(([label, value]) => (
                  <div key={label} className="border-b border-charcoal/10 pb-3">
                    <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-walnut">{label}</dt>
                    <dd className="mt-1 text-sm text-charcoal">{value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-5 text-xs font-semibold uppercase tracking-[0.14em] text-walnut">{copy.designCode}: {design.code}</p>
            </div>
          </div>
          <aside className="h-fit border border-charcoal/10 bg-white p-5 sm:p-7 lg:sticky lg:top-24">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-brand">{copy.madeToOrder}</p>
            <h2 className="mt-3 font-display text-2xl text-charcoal">{copy.requestTitle}</h2>
            <p className="mb-6 mt-3 text-sm leading-relaxed text-charcoal/65">{copy.requestText}</p>
            <DesignInquiryForm design={design} locale={locale} />
          </aside>
        </div>
        {relatedDesigns.length > 0 && (
          <section className="mt-16 border-t border-charcoal/10 pt-12">
            <h2 className="font-display text-3xl text-charcoal sm:text-4xl">{copy.relatedTitle}</h2>
            <ul className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {relatedDesigns.map((related) => (
                <li key={related.slug}>
                  <DesignCard design={related} locale={locale} copy={copy} />
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>
  );
}
