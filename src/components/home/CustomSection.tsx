import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SitePhoto } from "@/components/ui/SitePhoto";

export function CustomSection({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const { custom: c } = dict;
  return (
    <section className="bg-white">
      <div className="mx-auto grid max-w-site items-center gap-10 px-5 py-20 lg:grid-cols-2 lg:gap-20 lg:px-8 lg:py-28">
        <Reveal className="order-2 lg:order-1">
          <SectionHeading eyebrow={c.eyebrow} title={c.title} />
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-charcoal/80">{c.body}</p>
          <ButtonLink href={`/${locale}/custom-made`} className="mt-9">{c.cta}</ButtonLink>
        </Reveal>
        <Reveal delay={100} className="order-1 lg:order-2">
          <SitePhoto slot="custom" scene="custom" landscape alt={c.imageAlt} sizes="(min-width:1024px) 600px, 100vw" className="aspect-[4/3] rounded-card" />
        </Reveal>
      </div>
    </section>
  );
}
