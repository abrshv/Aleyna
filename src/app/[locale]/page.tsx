import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { BrandIntro } from "@/components/home/BrandIntro";
import { Collections } from "@/components/home/Collections";
import { ContactCta } from "@/components/home/ContactCta";
import { CustomSection } from "@/components/home/CustomSection";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { FurnitureDesignsPreview } from "@/components/home/FurnitureDesignsPreview";
import { Hero } from "@/components/home/Hero";
import { ValueStrip } from "@/components/home/ValueStrip";
import { HomeMotion } from "@/components/motion/HomeMotion";

export const dynamic = "force-dynamic";

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = getDictionary(locale);
  return (
    <>
      <Hero locale={locale} dict={dict} />
      <ValueStrip dict={dict} />
      <Collections locale={locale} dict={dict} />
      <FeaturedProducts locale={locale} dict={dict} />
      {/* Live Google Sheets MADE TO ORDER designs appear after Featured pieces. */}
      <FurnitureDesignsPreview locale={locale} />
      <BrandIntro locale={locale} dict={dict} />
      <CustomSection locale={locale} dict={dict} />
      <ContactCta locale={locale} dict={dict} />
      <HomeMotion />
    </>
  );
}
