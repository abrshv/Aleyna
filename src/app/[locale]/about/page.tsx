import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  Armchair,
  ArrowUpRight,
  Factory,
  Gem,
  Layers3,
  Ruler,
} from "lucide-react";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildMetadata } from "@/i18n/metadata";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PageHeader } from "@/components/ui/PageHeader";
import { SitePhoto } from "@/components/ui/SitePhoto";
import { Reveal } from "@/components/ui/Reveal";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { aboutPage } = getDictionary(locale);
  return buildMetadata({ locale, path: "/about", title: aboutPage.title, description: aboutPage.intro });
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { aboutPage: a, brand } = getDictionary(locale);

  const pillars = [
    { Icon: Factory, number: "01", title: a.plantCardTitle, body: a.plantCardBody },
    { Icon: Gem, number: "02", title: a.materialCardTitle, body: a.materialCardBody },
    { Icon: Armchair, number: "03", title: a.designCardTitle, body: a.designCardBody },
  ];

  const customerSteps = [
    { number: "01", title: a.stepBrowseTitle, body: a.stepBrowseBody, Icon: Layers3 },
    { number: "02", title: a.stepAskTitle, body: a.stepAskBody, Icon: Gem },
    { number: "03", title: a.stepCustomTitle, body: a.stepCustomBody, Icon: Ruler },
  ];

  return (
    <>
      <PageHeader eyebrow={a.eyebrow} title={a.title} />

      <section className="mx-auto grid max-w-site items-center gap-9 px-5 py-12 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-8 lg:py-20">
        <Reveal className="relative">
          <SitePhoto
            slot="hero"
            scene="living"
            alt={a.imageAlt}
            sizes="(min-width:1024px) 680px, 100vw"
            priority
            className="aspect-[5/4] rounded-card sm:aspect-[6/5]"
          />
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-4 rounded-sm border border-white/25 bg-charcoal/85 px-4 py-3 text-white backdrop-blur-sm sm:bottom-6 sm:left-6 sm:right-6 sm:px-5">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/65">{brand.name}</p>
              <p className="mt-1 text-sm font-medium">{a.locationLabel}</p>
            </div>
            <Factory className="h-6 w-6 shrink-0 text-white/85" strokeWidth={1.4} aria-hidden="true" />
          </div>
        </Reveal>

        <Reveal delay={100} className="lg:py-5">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">{a.storyEyebrow}</p>
          <h2 className="mt-4 max-w-xl font-display text-3xl font-medium leading-tight text-charcoal sm:text-4xl">
            {a.storyTitle}
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-charcoal/85">{a.intro}</p>
          <p className="mt-4 leading-8 text-charcoal/70">{a.p1}</p>
          <p className="mt-4 leading-8 text-charcoal/70">{a.p2}</p>
          <div className="mt-8 flex items-center gap-3 border-t border-stone pt-5">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand/10 text-brand">
              <Gem className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            </span>
            <p className="max-w-sm text-sm font-medium leading-6 text-charcoal">{a.storySignature}</p>
          </div>
        </Reveal>
      </section>

      <section className="border-y border-stone bg-[#faf8f5]">
        <div className="mx-auto max-w-site px-5 py-14 sm:py-16 lg:px-8 lg:py-20">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">{a.foundationEyebrow}</p>
            <div className="mt-3 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <h2 className="max-w-2xl font-display text-3xl font-medium leading-tight text-charcoal sm:text-4xl">{a.foundationTitle}</h2>
              <p className="max-w-md text-sm leading-7 text-charcoal/65">{a.foundationIntro}</p>
            </div>
          </Reveal>

          <div className="mt-9 grid gap-4 md:grid-cols-3">
            {pillars.map(({ Icon, number, title, body }, index) => (
              <Reveal key={number} delay={index * 90}>
                <article className="group h-full border border-stone bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-[0_16px_40px_rgba(41,39,36,0.07)] sm:p-7">
                  <div className="flex items-start justify-between">
                    <span className="flex h-12 w-12 items-center justify-center bg-[#f7f2ed] text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                      <Icon className="h-6 w-6" strokeWidth={1.45} aria-hidden="true" />
                    </span>
                    <span className="font-display text-sm text-walnut/65">{number}</span>
                  </div>
                  <h3 className="mt-7 font-display text-xl font-medium text-charcoal">{title}</h3>
                  <p className="mt-3 text-sm leading-7 text-charcoal/70">{body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-site gap-8 px-5 py-14 sm:py-16 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-20">
        <Reveal className="relative overflow-hidden bg-charcoal p-7 text-white sm:p-10 lg:p-12">
          <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full border border-white/10" />
          <div className="absolute -right-2 -top-2 h-28 w-28 rounded-full border border-white/10" />
          <div className="relative">
            <span className="flex h-12 w-12 items-center justify-center border border-white/20 bg-white/5 text-white">
              <Factory className="h-6 w-6" strokeWidth={1.4} aria-hidden="true" />
            </span>
            <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-white/55">{a.plantEyebrow}</p>
            <h2 className="mt-3 max-w-md font-display text-3xl font-medium leading-tight sm:text-4xl">{a.plantTitle}</h2>
            <p className="mt-6 max-w-lg leading-8 text-white/75">{a.plantBody}</p>
            <div className="mt-8 flex items-start gap-3 border-t border-white/15 pt-5">
              <span className="mt-0.5 text-brand"><Factory className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" /></span>
              <p className="text-sm leading-7 text-white/65">{a.plantNote}</p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={100} className="flex flex-col justify-center py-2 lg:py-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">{a.materialsEyebrow}</p>
          <h2 className="mt-3 font-display text-3xl font-medium leading-tight text-charcoal sm:text-4xl">{a.materialsTitle}</h2>
          <p className="mt-6 leading-8 text-charcoal/75">{a.materialsBody}</p>
          <div className="mt-7 border-l-2 border-brand bg-[#faf8f5] px-5 py-4">
            <p className="text-sm font-semibold text-charcoal">{a.materialsNoteTitle}</p>
            <p className="mt-2 text-sm leading-7 text-charcoal/70">{a.materialsNote}</p>
          </div>
        </Reveal>
      </section>

      <section className="bg-[#faf8f5]">
        <div className="mx-auto max-w-site px-5 py-14 sm:py-16 lg:px-8 lg:py-20">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">{a.customerEyebrow}</p>
            <h2 className="mt-3 max-w-2xl font-display text-3xl font-medium leading-tight text-charcoal sm:text-4xl">{a.customerTitle}</h2>
          </Reveal>
          <div className="mt-9 grid gap-7 md:grid-cols-3">
            {customerSteps.map(({ number, title, body, Icon }, index) => (
              <Reveal key={number} delay={index * 90}>
                <div className="flex h-full gap-4 border-t border-stone pt-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-white text-brand shadow-sm">
                    <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.16em] text-walnut">{number}</p>
                    <h3 className="mt-2 font-display text-xl font-medium text-charcoal">{title}</h3>
                    <p className="mt-2 text-sm leading-7 text-charcoal/70">{body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-site px-5 py-14 sm:py-16 lg:px-8 lg:py-20">
        <Reveal className="relative overflow-hidden bg-brand px-6 py-10 text-white sm:px-10 sm:py-12 lg:px-14">
          <div className="absolute -right-12 -top-16 h-56 w-56 rounded-full border border-white/15" />
          <div className="absolute -right-2 -top-6 h-36 w-36 rounded-full border border-white/15" />
          <div className="relative flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">{a.ctaEyebrow}</p>
              <h2 className="mt-3 font-display text-3xl font-medium leading-tight sm:text-4xl">{a.ctaTitle}</h2>
              <p className="mt-4 max-w-xl leading-7 text-white/85">{a.ctaBody}</p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <ButtonLink href={`/${locale}/collections`} variant="light">{a.ctaCollections}<ArrowUpRight className="h-4 w-4" aria-hidden="true" /></ButtonLink>
              <ButtonLink href={`/${locale}/contact`} variant="ghostLight">{a.ctaContact}<ArrowUpRight className="h-4 w-4" aria-hidden="true" /></ButtonLink>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
