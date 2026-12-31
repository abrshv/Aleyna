import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { buildMetadata } from "@/i18n/metadata";
import { getMadeToOrderDesigns } from "@/lib/sheets/made-to-order";
import { getCatalogueCategories } from "@/lib/sheets/catalogue";
import { furnitureDesignCopy } from "@/data/furniture-design-copy";
import { DesignCatalogue } from "@/components/designs/DesignCatalogue";
import { PageHeader } from "@/components/ui/PageHeader";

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
      <PageHeader eyebrow={copy.eyebrow} title={copy.title} subtitle={copy.description} />
      <section className="mx-auto max-w-site px-4 py-6 sm:px-5 sm:py-8 lg:px-6 lg:py-9">
        <DesignCatalogue locale={locale} designs={designs} categories={categories} />
      </section>
    </div>
  );
}
