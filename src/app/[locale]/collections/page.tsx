import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildMetadata } from "@/i18n/metadata";
import { CatalogueView } from "@/components/catalogue/CatalogueView";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { catalogue } = getDictionary(locale);
  return buildMetadata({ locale, path: "/collections", title: catalogue.title, description: catalogue.subtitle });
}

export default async function CollectionsPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <CatalogueView locale={locale} dict={getDictionary(locale)} />;
}
