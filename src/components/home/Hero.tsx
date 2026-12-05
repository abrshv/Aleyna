import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SitePhoto } from "@/components/ui/SitePhoto";
import { ArrowRight } from "lucide-react";

export function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const { hero } = dict;
  return (
    <section className="mx-auto grid max-w-site items-center gap-10 px-5 pb-12 pt-10 lg:grid-cols-[0.95fr_1.25fr] lg:gap-16 lg:px-8 lg:pb-20 lg:pt-16">
      <div className="hero-rise order-2 lg:order-1">
        <h1 className="font-display uppercase">
          <span className="block text-2xl font-medium tracking-[0.06em] text-charcoal sm:text-3xl lg:text-[2.1rem]">{hero.titleLine1}</span>
          <span className="mt-2 block text-[2.9rem] font-medium leading-[1.02] tracking-tight text-brand-dark sm:text-6xl lg:text-[4.5rem]">{hero.titleLine2}</span>
        </h1>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-charcoal/80">{hero.subtitle}</p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={`/${locale}/collections`}>{hero.cta}<ArrowRight className="h-4 w-4" aria-hidden="true" /></ButtonLink>
          <ButtonLink href={`/${locale}/contact`} variant="outline">{hero.ctaSecondary}</ButtonLink>
        </div>
      </div>
      <SitePhoto slot="hero" scene="living" landscape priority alt={hero.imageAlt} sizes="(min-width:1024px) 700px, 100vw"
        className="hero-rise order-1 aspect-[4/3] rounded-card [animation-delay:120ms] sm:aspect-[16/11] lg:order-2 lg:aspect-[16/12]" />
    </section>
  );
}
