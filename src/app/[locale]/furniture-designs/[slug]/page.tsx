import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { isLocale } from "@/i18n/config";
import { buildMetadata } from "@/i18n/metadata";
import { getMadeToOrderDesignBySlug, getMadeToOrderDesigns } from "@/lib/sheets/made-to-order";
import { DesignInquiryForm } from "@/components/designs/DesignInquiryForm";
import { DesignImageGallery } from "@/components/designs/DesignImageGallery";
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
    description: furnitureDesignCopy[locale].description,
  });
}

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
  const images = [...new Set([design.imageUrl, ...design.gallery].filter((image): image is string => Boolean(image)))];
  return (
    <div className="bg-ivory py-10 sm:py-14">
      <div className="mx-auto max-w-site px-5 lg:px-8">
        <Link href={`/${locale}/furniture-designs`} className="mb-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-charcoal/65 hover:text-brand">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> {copy.backToDesigns}
        </Link>
        <div className="grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
          <div>
            <DesignImageGallery
              images={images}
              alt={design.name[locale]}
              locale={locale}
              placeholder={copy.conceptLabel}
            />
            <div className="mt-5 flex flex-wrap items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-walnut">
              <span className="bg-white px-3 py-2">{copy.conceptLabel}</span>
              <span className="bg-white px-3 py-2">{copy.madeToOrder}</span>
            </div>
            <h1 className="mt-5 max-w-[28ch] font-display text-[1.35rem] font-semibold leading-[1.55] tracking-normal text-charcoal sm:text-2xl sm:leading-[1.5] lg:text-[1.75rem]">{design.name[locale]}</h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-charcoal/65">{copy.productionTimeToBeConfirmed}</p>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-charcoal/75">{copy.customizationText}</p>
            <p className="mt-6 border-t border-charcoal/15 pt-5 text-xs font-semibold uppercase tracking-[0.14em] text-walnut">
              {copy.designCode}: {design.code}
            </p>
          </div>
          <aside className="h-fit border border-charcoal/10 bg-white p-5 sm:p-7 lg:sticky lg:top-24">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-brand">{copy.madeToOrder}</p>
            <h2 className="mt-3 font-display text-lg font-semibold leading-snug text-charcoal sm:text-xl">{copy.requestTitle}</h2>
            <p className="mb-6 mt-3 text-sm leading-relaxed text-charcoal/65">{copy.requestText}</p>
            <DesignInquiryForm design={design} locale={locale} />
          </aside>
        </div>
        {relatedDesigns.length > 0 && (
          <section className="mt-16 border-t border-charcoal/10 pt-12">
            <h2 className="font-display text-xl font-semibold leading-snug text-charcoal sm:text-2xl">{copy.relatedTitle}</h2>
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
