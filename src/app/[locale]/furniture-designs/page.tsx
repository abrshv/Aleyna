import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { buildMetadata } from "@/i18n/metadata";
import { getMadeToOrderDesigns } from "@/lib/sheets/made-to-order";
import { getCatalogueCategories } from "@/lib/sheets/catalogue";
import { furnitureDesignCopy } from "@/data/furniture-design-copy";
import { DesignCatalogue } from "@/components/designs/DesignCatalogue";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const copy = furnitureDesignCopy[locale];
  return buildMetadata({
    locale,
    path: "/furniture-designs",
    title: copy.navLabel,
    description: copy.description,
  });
}

export default async function FurnitureDesignsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const copy = furnitureDesignCopy[locale];
  const [designs, categories] = await Promise.all([
    getMadeToOrderDesigns(),
    getCatalogueCategories(),
  ]);

  return (
    <div className="bg-ivory">
      <section className="border-b border-charcoal/10 bg-ivory py-14 sm:py-20">
        <div className="mx-auto max-w-site px-5 lg:px-8">
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-brand">{copy.eyebrow}</p>
          <h1 className="mt-3 max-w-4xl font-display text-4xl font-medium leading-tight text-charcoal sm:text-5xl">{copy.title}</h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-charcoal/70">{copy.description}</p>
          <div className="mt-8 grid gap-3 border-t border-charcoal/10 pt-6 md:grid-cols-3">
            {copy.steps.map((step, index) => (
              <div key={step} className="flex gap-3 text-sm leading-relaxed text-charcoal/75">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand text-xs font-semibold text-white">{index + 1}</span>
                <span>{step}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-site px-5 lg:px-8">
          <div className="mb-9 flex flex-col gap-2 border-l-2 border-brand pl-4">
            <h2 className="font-display text-2xl text-charcoal">{copy.noticeTitle}</h2>
            <p className="max-w-4xl text-sm leading-relaxed text-charcoal/65">{copy.noticeText}</p>
          </div>
          <DesignCatalogue locale={locale} designs={designs} categories={categories} />
        </div>
      </section>
    </div>
  );
}
