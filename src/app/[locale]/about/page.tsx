import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowUpRight,
  BadgeCheck,
  Building2,
  Factory,
  Gem,
  HeartHandshake,
  Hotel,
  House,
  Landmark,
  Palette,
  Ruler,
  School,
  ShieldCheck,
  Sofa,
  Sparkles,
  Target,
  Wallet,
  Wrench,
} from "lucide-react";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildMetadata } from "@/i18n/metadata";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { aboutPage } = getDictionary(locale);
  return buildMetadata({
    locale,
    path: "/about",
    title: aboutPage.title,
    description: aboutPage.intro,
  });
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { aboutPage: a } = getDictionary(locale);

  const challenges = [
    { number: "01", title: a.challenge1Title, body: a.challenge1Body, Icon: Sofa },
    { number: "02", title: a.challenge2Title, body: a.challenge2Body, Icon: Gem },
    { number: "03", title: a.challenge3Title, body: a.challenge3Body, Icon: Ruler },
  ];

  const solutions = [
    { number: "01", title: a.solution1Title, body: a.solution1Body, Icon: Factory },
    { number: "02", title: a.solution2Title, body: a.solution2Body, Icon: Sparkles },
    { number: "03", title: a.solution3Title, body: a.solution3Body, Icon: Palette },
    { number: "04", title: a.solution4Title, body: a.solution4Body, Icon: Wrench },
  ];

  const qualities = [
    { title: a.quality1Title, body: a.quality1Body, Icon: Sparkles },
    { title: a.quality2Title, body: a.quality2Body, Icon: Gem },
    { title: a.quality3Title, body: a.quality3Body, Icon: BadgeCheck },
    { title: a.quality4Title, body: a.quality4Body, Icon: Ruler },
  ];

  const photos = [
    { src: "/images/about/workshop-edge-banding.webp", alt: a.photo1Alt, caption: a.photo1Caption },
    { src: "/images/about/workshop-machinery.webp", alt: a.photo2Alt, caption: a.photo2Caption },
    { src: "/images/about/workshop-panel-press.webp", alt: a.photo3Alt, caption: a.photo3Caption },
  ];

  const sectors = [
    { title: a.service1Title, body: a.service1Body, Icon: Hotel },
    { title: a.service2Title, body: a.service2Body, Icon: House },
    { title: a.service3Title, body: a.service3Body, Icon: School },
    { title: a.service4Title, body: a.service4Body, Icon: Landmark },
    { title: a.service5Title, body: a.service5Body, Icon: Building2 },
  ];

  const missionValues = [
    { title: a.missionQuality, body: a.missionQualityBody },
    { title: a.missionFunctionality, body: a.missionFunctionalityBody },
    { title: a.missionDurability, body: a.missionDurabilityBody },
    { title: a.missionDesign, body: a.missionDesignBody },
    { title: a.missionAffordability, body: a.missionAffordabilityBody },
    { title: a.missionSatisfaction, body: a.missionSatisfactionBody },
  ];

  const customerFactors = [
    { title: a.buyerTitle, body: a.buyerBody, Icon: Target },
    { title: a.budgetTitle, body: a.budgetBody, Icon: Wallet },
    { title: a.channelTitle, body: a.channelBody, Icon: HeartHandshake },
  ];

  const commitments = [
    a.commitment1,
    a.commitment2,
    a.commitment3,
    a.commitment4,
    a.commitment5,
  ];

  return (
    <>
      <PageHeader eyebrow={a.eyebrow} title={a.title} subtitle={a.intro} />

      <section className="mx-auto grid max-w-site items-center gap-8 px-5 py-12 sm:py-16 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14 lg:px-8 lg:py-20">
        <Reveal className="relative order-2 overflow-hidden rounded-card bg-[#eee8e1] lg:order-1">
          <div className="relative aspect-[5/4]">
            <Image
              src={photos[0].src}
              alt={photos[0].alt}
              fill
              priority
              sizes="(min-width:1024px) 48vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-4 border border-white/20 bg-charcoal/85 px-4 py-3 text-white backdrop-blur-sm sm:bottom-6 sm:left-6 sm:right-6 sm:px-5">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/65">{a.foundedLabel}</p>
              <p className="mt-1 font-display text-2xl font-semibold">{a.foundedYear}</p>
            </div>
            <Factory className="h-7 w-7 shrink-0 text-white/85" strokeWidth={1.4} aria-hidden="true" />
          </div>
        </Reveal>

        <Reveal delay={100} className="order-1 lg:order-2">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">{a.backgroundEyebrow}</p>
          <h2 className="mt-3 max-w-xl font-display text-3xl font-medium leading-tight text-charcoal sm:text-4xl">{a.backgroundTitle}</h2>
          <p className="mt-5 leading-8 text-charcoal/75">{a.backgroundBody}</p>
          <div className="mt-7 border-l-2 border-brand bg-[#faf8f5] px-5 py-4">
            <p className="text-sm font-semibold text-charcoal">{a.foundedNoteTitle}</p>
            <p className="mt-1 text-sm leading-7 text-charcoal/70">{a.foundedNote}</p>
          </div>
        </Reveal>
      </section>

      <section className="border-y border-stone bg-[#faf8f5]">
        <div className="mx-auto max-w-site px-5 py-14 sm:py-16 lg:px-8 lg:py-20">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">{a.marketEyebrow}</p>
            <div className="mt-3 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <h2 className="max-w-2xl font-display text-3xl font-medium leading-tight text-charcoal sm:text-4xl">{a.marketTitle}</h2>
              <p className="max-w-md text-sm leading-7 text-charcoal/65">{a.marketIntro}</p>
            </div>
          </Reveal>
          <div className="mt-9 grid gap-4 md:grid-cols-3">
            {challenges.map(({ number, title, body, Icon }, index) => (
              <Reveal key={number} delay={index * 80}>
                <article className="group h-full border border-stone bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-brand/35 hover:shadow-[0_16px_40px_rgba(41,39,36,0.07)] sm:p-7">
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center bg-[#f7f2ed] text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                      <Icon className="h-6 w-6" strokeWidth={1.45} aria-hidden="true" />
                    </span>
                    <span className="font-display text-sm text-walnut/65">{number}</span>
                  </div>
                  <h3 className="mt-6 font-display text-xl font-medium text-charcoal">{title}</h3>
                  <p className="mt-3 text-sm leading-7 text-charcoal/70">{body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-site gap-10 px-5 py-14 sm:py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-8 lg:py-20">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">{a.solutionsEyebrow}</p>
          <h2 className="mt-3 font-display text-3xl font-medium leading-tight text-charcoal sm:text-4xl">{a.solutionsTitle}</h2>
          <p className="mt-5 leading-8 text-charcoal/70">{a.solutionsIntro}</p>
          <div className="mt-7 flex items-center gap-3 border-t border-stone pt-5">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand/10 text-brand">
              <Wrench className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            </span>
            <p className="max-w-sm text-sm font-medium leading-6 text-charcoal">{a.repairNote}</p>
          </div>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2">
          {solutions.map(({ number, title, body, Icon }, index) => (
            <Reveal key={number} delay={index * 70}>
              <article className="h-full border border-stone bg-white p-6 sm:p-7">
                <div className="flex items-start justify-between">
                  <Icon className="h-6 w-6 text-brand" strokeWidth={1.5} aria-hidden="true" />
                  <span className="font-display text-sm text-walnut/65">{number}</span>
                </div>
                <h3 className="mt-7 font-display text-xl font-medium text-charcoal">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-charcoal/70">{body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-charcoal text-white">
        <div className="mx-auto max-w-site px-5 py-14 sm:py-16 lg:px-8 lg:py-20">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/55">{a.differenceEyebrow}</p>
            <h2 className="mt-3 max-w-2xl font-display text-3xl font-medium leading-tight sm:text-4xl">{a.differenceTitle}</h2>
          </Reveal>
          <div className="mt-9 grid gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {qualities.map(({ title, body, Icon }, index) => (
              <Reveal key={title} delay={index * 70}>
                <article className="h-full bg-charcoal p-6 sm:p-7">
                  <Icon className="h-7 w-7 text-[#e5b2a8]" strokeWidth={1.4} aria-hidden="true" />
                  <h3 className="mt-6 font-display text-xl font-medium">{title}</h3>
                  <p className="mt-3 text-sm leading-7 text-white/65">{body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-site px-5 py-14 sm:py-16 lg:px-8 lg:py-20">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">{a.galleryEyebrow}</p>
          <div className="mt-3 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 className="max-w-2xl font-display text-3xl font-medium leading-tight text-charcoal sm:text-4xl">{a.galleryTitle}</h2>
            <p className="max-w-md text-sm leading-7 text-charcoal/65">{a.galleryIntro}</p>
          </div>
        </Reveal>
        <div className="mt-9 grid gap-5 md:grid-cols-3">
          {photos.map((photo, index) => (
            <Reveal key={photo.src} delay={index * 80}>
              <figure className="group overflow-hidden border border-stone bg-white">
                <div className="relative aspect-[4/3] overflow-hidden bg-[#eee8e1]">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width:1024px) 31vw, (min-width:768px) 45vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                  />
                </div>
                <figcaption className="px-5 py-4 text-sm font-medium text-charcoal">{photo.caption}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-stone bg-[#faf8f5]">
        <div className="mx-auto max-w-site px-5 py-14 sm:py-16 lg:px-8 lg:py-20">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">{a.servicesEyebrow}</p>
            <div className="mt-3 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <h2 className="max-w-2xl font-display text-3xl font-medium leading-tight text-charcoal sm:text-4xl">{a.servicesTitle}</h2>
              <p className="max-w-md text-sm leading-7 text-charcoal/65">{a.servicesIntro}</p>
            </div>
          </Reveal>
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {sectors.map(({ title, body, Icon }, index) => (
              <Reveal key={title} delay={index * 60}>
                <article className="flex h-full gap-4 border border-stone bg-white p-5 sm:p-6">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#f7f2ed] text-brand">
                    <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-medium text-charcoal">{title}</h3>
                    <p className="mt-2 text-sm leading-7 text-charcoal/70">{body}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-site gap-5 px-5 py-14 sm:py-16 lg:grid-cols-2 lg:px-8 lg:py-20">
        <Reveal className="relative overflow-hidden bg-brand p-7 text-white sm:p-9 lg:p-11">
          <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full border border-white/15" />
          <div className="relative">
            <Target className="h-7 w-7 text-white/85" strokeWidth={1.4} aria-hidden="true" />
            <p className="mt-7 text-xs font-semibold uppercase tracking-[0.2em] text-white/70">{a.visionEyebrow}</p>
            <h2 className="mt-3 font-display text-3xl font-medium sm:text-4xl">{a.visionTitle}</h2>
            <p className="mt-5 leading-8 text-white/85">{a.visionBody}</p>
          </div>
        </Reveal>
        <Reveal delay={100} className="border border-stone bg-white p-7 sm:p-9 lg:p-11">
          <ShieldCheck className="h-7 w-7 text-brand" strokeWidth={1.4} aria-hidden="true" />
          <p className="mt-7 text-xs font-semibold uppercase tracking-[0.2em] text-brand">{a.missionEyebrow}</p>
          <h2 className="mt-3 font-display text-3xl font-medium text-charcoal sm:text-4xl">{a.missionTitle}</h2>
          <p className="mt-5 leading-8 text-charcoal/70">{a.missionBody}</p>
          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            {missionValues.map((value) => (
              <div key={value.title} className="border-t border-stone pt-3">
                <h3 className="text-sm font-semibold text-charcoal">{value.title}</h3>
                <p className="mt-1 text-sm leading-6 text-charcoal/65">{value.body}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="bg-[#faf8f5]">
        <div className="mx-auto max-w-site px-5 py-14 sm:py-16 lg:px-8 lg:py-20">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">{a.customerEyebrow}</p>
            <h2 className="mt-3 max-w-2xl font-display text-3xl font-medium leading-tight text-charcoal sm:text-4xl">{a.customerTitle}</h2>
            <p className="mt-4 max-w-2xl leading-7 text-charcoal/70">{a.customerIntro}</p>
          </Reveal>
          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {customerFactors.map(({ title, body, Icon }, index) => (
              <Reveal key={title} delay={index * 80}>
                <article className="h-full border-t-2 border-brand bg-white p-6 sm:p-7">
                  <Icon className="h-6 w-6 text-brand" strokeWidth={1.5} aria-hidden="true" />
                  <h3 className="mt-5 font-display text-xl font-medium text-charcoal">{title}</h3>
                  <p className="mt-3 text-sm leading-7 text-charcoal/70">{body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-site px-5 py-14 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">{a.commitmentEyebrow}</p>
            <h2 className="mt-3 font-display text-3xl font-medium leading-tight text-charcoal sm:text-4xl">{a.commitmentTitle}</h2>
            <p className="mt-5 leading-8 text-charcoal/70">{a.commitmentIntro}</p>
          </Reveal>
          <Reveal delay={100}>
            <ul className="divide-y divide-stone border-y border-stone">
              {commitments.map((item, index) => (
                <li key={item} className="flex gap-3 py-4">
                  <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand" strokeWidth={1.6} aria-hidden="true" />
                  <span className="text-sm leading-7 text-charcoal/80">{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-site px-5 pb-14 sm:pb-16 lg:px-8 lg:pb-20">
        <Reveal className="relative overflow-hidden bg-brand px-6 py-10 text-white sm:px-10 sm:py-12 lg:px-14">
          <div className="absolute -right-12 -top-16 h-56 w-56 rounded-full border border-white/15" />
          <div className="relative flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">{a.ctaEyebrow}</p>
              <h2 className="mt-3 font-display text-3xl font-medium leading-tight sm:text-4xl">{a.ctaTitle}</h2>
              <p className="mt-4 max-w-xl leading-7 text-white/85">{a.ctaBody}</p>
              <p className="mt-6 font-display text-lg italic text-white">{a.promise}</p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <ButtonLink href={"/" + locale + "/collections"} variant="light">
                {a.ctaCollections}<ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href={"/" + locale + "/contact"} variant="ghostLight">
                {a.ctaContact}<ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}

