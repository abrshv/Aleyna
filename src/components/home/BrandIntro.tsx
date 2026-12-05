import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SitePhoto } from "@/components/ui/SitePhoto";

export function BrandIntro({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const { about: a } = dict;
  return (
    <section className="mx-auto grid max-w-site items-center gap-10 px-5 py-20 lg:grid-cols-2 lg:gap-20 lg:px-8 lg:py-28">
      <Reveal>
        <SitePhoto slot="brand" scene="living" alt={a.imageAlt} sizes="(min-width:1024px) 600px, 100vw" className="aspect-[4/5] rounded-card sm:aspect-[5/4] lg:aspect-[4/5]" />
      </Reveal>
      <Reveal delay={100}>
        <SectionHeading eyebrow={a.eyebrow} title={a.title} />
        <p className="mt-6 max-w-lg text-lg leading-relaxed text-charcoal/80">{a.body}</p>
        <p className="mt-4 max-w-lg leading-relaxed text-charcoal/70">{a.body2}</p>
        <ButtonLink href={`/${locale}/about`} variant="outline" className="mt-9">{a.cta}</ButtonLink>
      </Reveal>
    </section>
  );
}
