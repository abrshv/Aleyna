import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Armchair, Gem, Hammer, Ruler } from "lucide-react";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildMetadata } from "@/i18n/metadata";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PageHeader } from "@/components/ui/PageHeader";
import { SitePhoto } from "@/components/ui/SitePhoto";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { aboutPage } = getDictionary(locale);
  return buildMetadata({ locale, path: "/about", title: aboutPage.eyebrow, description: aboutPage.intro });
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { aboutPage: a, values, about, contactCta, nav } = getDictionary(locale);
  const items = [[Gem, values.materials], [Armchair, values.design], [Hammer, values.craft], [Ruler, values.custom]] as const;
  return (
    <>
      <PageHeader eyebrow={a.eyebrow} title={a.title} />
      <section className="mx-auto grid max-w-site items-center gap-10 px-5 py-14 lg:grid-cols-2 lg:gap-20 lg:px-8 lg:py-20">
        <SitePhoto slot="brand" scene="living" alt={about.imageAlt} sizes="(min-width:1024px) 600px, 100vw" className="aspect-[4/5] rounded-card sm:aspect-[5/4] lg:aspect-[4/5]" />
        <div>
          <p className="text-xl leading-relaxed text-charcoal">{a.intro}</p>
          <p className="mt-5 leading-relaxed text-charcoal/80">{a.p1}</p>
          <p className="mt-4 leading-relaxed text-charcoal/80">{a.p2}</p>
          <h2 className="mt-10 text-xs font-semibold uppercase tracking-[0.2em] text-brand">{a.highlightsTitle}</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {items.map(([Icon, text]) => (
              <li key={text} className="flex items-center gap-3 border border-stone bg-white px-4 py-3.5 text-sm font-medium">
                <Icon className="h-5 w-5 shrink-0 text-brand" strokeWidth={1.5} aria-hidden="true" />{text}
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <p className="font-display text-2xl">{a.ctaTitle}</p>
            <ButtonLink href={`/${locale}/contact`}>{contactCta.cta}</ButtonLink>
          </div>
          <span className="sr-only">{nav.about}</span>
        </div>
      </section>
    </>
  );
}
