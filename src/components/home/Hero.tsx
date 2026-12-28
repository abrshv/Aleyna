
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/locales/en";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SitePhoto } from "@/components/ui/SitePhoto";
import { getCatalogueData } from "@/data/catalogue";
import { HeroProductSlideshow, type HeroProductSlide } from "./HeroProductSlideshow";
import { ArrowDown, ArrowRight } from "lucide-react";

/** Full-bleed ALEYNA hero with an automatically rotating product-photo background. */
export async function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const { hero } = dict;
  const { products } = await getCatalogueData();
  const orderedProducts = [...products].sort(
    (a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)) || (a.order ?? 999) - (b.order ?? 999),
  );
  const seenImages = new Set<string>();
  const slides: HeroProductSlide[] = orderedProducts
    .flatMap((product) => [
      ...(product.mainImage ? [{ src: product.mainImage, alt: product.name_en }] : []),
      ...(product.gallery ?? []).map((src, index) => ({
        src,
        alt: `${product.name_en} — additional view ${index + 1}`,
      })),
    ])
    .filter((slide) => {
      if (seenImages.has(slide.src)) return false;
      seenImages.add(slide.src);
      return true;
    })
    .slice(0, 6);

  return (
    <section
      data-aleyna-hero
      aria-labelledby="aleyna-hero-title"
      className="relative isolate -mt-16 flex min-h-[calc(100svh+4rem)] overflow-hidden bg-charcoal lg:-mt-[4.5rem] lg:min-h-[calc(100svh+4.5rem)]"
    >
      <div
        data-hero-media
        aria-hidden="true"
        className="absolute inset-0 overflow-hidden"
      >
        {slides.length > 0 ? (
          <HeroProductSlideshow slides={slides} />
        ) : (
          <div data-hero-poster className="absolute inset-0 scale-[1.02]">
            <SitePhoto
              slot="hero"
              scene="living"
              landscape
              priority
              alt={hero.imageAlt}
              sizes="100vw"
              className="h-full w-full object-cover"
            />
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/35 to-black/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/15" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[inherit] w-full max-w-site flex-col justify-end px-6 pb-24 pt-36 sm:px-10 sm:pb-28 lg:px-14 lg:pb-28">
        <div className="max-w-3xl text-white">
          <p
            data-hero-intro
            className="mb-5 text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-white/85 sm:text-xs"
          >
            {dict.brand.tagline}
          </p>

          {/* One continuous gradient across both headline lines */}
          <h1
            id="aleyna-hero-title"
            className="hero-title-gradient-block w-fit max-w-3xl font-display uppercase leading-[0.98]"
          >
            <span
              data-hero-title-line
              className="mb-2 block overflow-hidden"
            >
              <span className="block text-xl font-medium tracking-[0.12em] sm:text-2xl lg:text-3xl">
                {hero.titleLine1}
              </span>
            </span>

            <span
              data-hero-title-line
              className="block overflow-hidden"
            >
              <span className="block text-[clamp(3rem,8vw,7.2rem)] font-semibold leading-[0.96] tracking-tight">
                {hero.titleLine2}
              </span>
            </span>
          </h1>

          <p
            data-hero-body
            className="mt-6 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg"
          >
            {hero.subtitle}
          </p>

          <div
            data-hero-actions
            className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4"
          >
            <ButtonLink
              href={`/${locale}/collections`}
              variant="light"
            >
              {hero.cta}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>

            <ButtonLink
              href={`/${locale}/contact`}
              variant="ghostLight"
            >
              {hero.ctaSecondary}
            </ButtonLink>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-white/80"
      >
        <ArrowDown className="h-4 w-4 animate-bounce" />
      </div>
    </section>
  );
}
