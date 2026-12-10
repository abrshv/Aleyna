import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildMetadata } from "@/i18n/metadata";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { PageHeader } from "@/components/ui/PageHeader";
import { SitePhoto } from "@/components/ui/SitePhoto";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { customPage } = getDictionary(locale);
  return buildMetadata({ locale, path: "/custom-made", title: customPage.title, description: customPage.subtitle });
}

export default async function CustomMadePage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { customPage: c, custom } = getDictionary(locale);
  const steps = [c.step1, c.step2, c.step3];

  return (
    <>
      <PageHeader eyebrow={c.eyebrow} title={c.title} subtitle={c.subtitle} />
      <section className="mx-auto grid max-w-site gap-12 px-5 py-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:px-8 lg:py-20">
        <div>
          <SitePhoto slot="custom" scene="custom" landscape alt={custom.imageAlt} sizes="(min-width:1024px) 480px, 100vw" className="aspect-[4/3] rounded-card" />
          <h2 className="mt-9 font-display text-2xl">{c.stepsTitle}</h2>
          <ol className="mt-5 space-y-4">
            {steps.map((step, index) => (
              <li key={step} className="flex items-start gap-4">
                <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center bg-brand text-sm font-semibold text-white">{index + 1}</span>
                <span className="pt-1">{step}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="border border-stone bg-white p-6 sm:p-9">
          <h2 className="mb-7 font-display text-2xl">{c.formTitle}</h2>
          <InquiryForm mode="custom" />
        </div>
      </section>
    </>
  );
}
