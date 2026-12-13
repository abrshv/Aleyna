import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Ruler } from "lucide-react";
import { isLocale } from "@/i18n/config";
import { buildMetadata } from "@/i18n/metadata";
import { FurnitureArt } from "@/components/ui/FurnitureArt";
import { DesignInquiryForm } from "@/components/designs/DesignInquiryForm";
import { furnitureDesigns, getFurnitureDesign } from "@/data/furniture-designs";
import { furnitureDesignCopy } from "@/data/furniture-design-copy";

export async function generateStaticParams() {
  return furnitureDesigns.map((design) => ({ slug: design.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const design = getFurnitureDesign(slug);
  if (!design) return {};
  return buildMetadata({
    locale,
    path: `/furniture-designs/${slug}`,
    title: design.name[locale],
    description: design.description[locale],
  });
}

export default async function FurnitureDesignDetailPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const design = getFurnitureDesign(slug);
  if (!design) notFound();
  const copy = furnitureDesignCopy[locale];
  return (
    <div className="bg-ivory py-10 sm:py-14">
      <div className="mx-auto max-w-site px-5 lg:px-8">
        <Link href={`/${locale}/furniture-designs`} className="mb-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-charcoal/65 hover:text-brand">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> {copy.backToDesigns}
        </Link>
        <div className="grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
          <div>
            <div className="aspect-[4/3] overflow-hidden bg-stone sm:aspect-[5/4]">
              <FurnitureArt scene={design.scene} landscape label={`${design.name[locale]} — ${copy.conceptLabel}`} />
            </div>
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
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-walnut">{copy.designCode}: {design.code}</p>
            </div>
          </div>
          <aside className="h-fit border border-charcoal/10 bg-white p-5 sm:p-7 lg:sticky lg:top-24">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-brand">{copy.madeToOrder}</p>
            <h2 className="mt-3 font-display text-2xl text-charcoal">{copy.requestTitle}</h2>
            <p className="mb-6 mt-3 text-sm leading-relaxed text-charcoal/65">{copy.requestText}</p>
            <DesignInquiryForm design={design} locale={locale} />
          </aside>
        </div>
      </div>
    </div>
  );
}
