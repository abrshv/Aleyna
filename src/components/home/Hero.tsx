import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/locales/en";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SitePhoto } from "@/components/ui/SitePhoto";
import { ArrowRight } from "lucide-react";

/**
 * Photo-led ALEYNA homepage hero.
 * Mobile uses a full-bleed photograph with a contrast scrim and overlaid copy;
 * desktop uses the reference's split editorial layout with copy on the left.
 */
export function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const { hero } = dict;

  return (
    <section className="mx-auto max-w-site px-0 sm:px-5 lg:px-8 lg:py-10">
      {/* Mobile: full-bleed image with readable text overlay. */}
      <div className="relative isolate min-h-[560px] overflow-hidden bg-charcoal sm:min-h-[620px] lg:hidden">
        <div className="absolute inset-0 z-0">
          <SitePhoto
            slot="hero"
            scene="living"
            landscape
            priority
            alt={hero.imageAlt}
            sizes="100vw"
            className="h-full w-full"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 z-10 bg-gradient-to-t from-black/80 via-black/35 to-black/10"
        />
        <div className="relative z-20 flex min-h-[560px] flex-col justify-end px-6 pb-10 pt-32 sm:min-h-[620px] sm:px-10 sm:pb-14">
          <p className="mb-4 text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-white/85">
            {dict.brand.tagline}
          </p>
          <h1 className="max-w-xl font-display uppercase leading-[0.98] text-white">
            <span className="block text-xl font-medium tracking-[0.12em] sm:text-2xl">
              {hero.titleLine1}
            </span>
            <span className="mt-2 block text-[clamp(2.7rem,11vw,4.3rem)] font-semibold leading-[0.98] tracking-tight text-white">
              {hero.titleLine2}
            </span>
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-white/90 sm:text-lg">
            {hero.subtitle}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <ButtonLink href={`/${locale}/collections`} variant="light">
              {hero.cta}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        </div>
      </div>

      {/* Desktop: calm editorial split, matching the supplied laptop reference. */}
      <div className="hidden overflow-hidden bg-white lg:grid lg:min-h-[500px] lg:grid-cols-[0.88fr_1.12fr]">
        <div className="flex flex-col justify-center px-10 py-14 xl:px-14 xl:py-16">
          <p className="mb-5 text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-walnut">
            {dict.brand.tagline}
          </p>
          <h1 className="font-display uppercase leading-[0.98] text-charcoal">
            <span className="block text-3xl font-medium tracking-[0.08em] xl:text-[2.1rem]">
              {hero.titleLine1}
            </span>
            <span className="mt-2 block text-[clamp(3.5rem,5vw,5rem)] font-semibold leading-[0.96] tracking-tight text-brand-dark">
              {hero.titleLine2}
            </span>
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-charcoal/75">
            {hero.subtitle}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <ButtonLink href={`/${locale}/collections`}>
              {hero.cta}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href={`/${locale}/contact`} variant="outline">
              {hero.ctaSecondary}
            </ButtonLink>
          </div>
        </div>
        <SitePhoto
          slot="hero"
          scene="living"
          landscape
          priority
          alt={hero.imageAlt}
          sizes="(min-width:1280px) 760px, 58vw"
          className="h-full min-h-[500px] w-full"
        />
      </div>
    </section>
  );
}
