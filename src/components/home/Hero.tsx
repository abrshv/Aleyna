import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { heroImage } from "@/config/business";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { HeroIllustration } from "./HeroIllustration";

export function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const { hero } = dict;
  return (
    <section className="mx-auto grid max-w-site items-center gap-10 px-5 py-12 lg:grid-cols-[1fr_1.15fr] lg:gap-14 lg:px-8 lg:py-20">
      <div className="hero-rise">
        <h1 className="font-display text-5xl font-medium leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
          <span className="block text-charcoal">{hero.titleLine1}</span>
          <span className="block text-brand-dark">{hero.titleLine2}</span>
        </h1>
        <p className="mt-6 max-w-md text-lg text-charcoal/80">{hero.subtitle}</p>
        <Link
          href={`/${locale}/collections`}
          className="mt-9 inline-flex items-center gap-2.5 rounded-ui bg-brand px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-brand-dark"
        >
          {hero.cta}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
      <div className="hero-rise aspect-[16/11] overflow-hidden rounded-card bg-stone [animation-delay:120ms]">
        {heroImage ? (
          <Image src={heroImage.src} width={heroImage.width} height={heroImage.height} alt={hero.imageAlt} priority className="h-full w-full object-cover" />
        ) : (
          <HeroIllustration alt={hero.imageAlt} />
        )}
      </div>
    </section>
  );
}
