import { MessageCircle } from "lucide-react";
import { whatsappHref } from "@/config/business";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/locales/en";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";

export function ContactCta({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const { contactCta: c } = dict;
  const wa = whatsappHref();
  return (
    <section className="mx-auto max-w-site px-5 py-20 lg:px-8 lg:py-28">
      <Reveal>
        <div className="on-brand relative overflow-hidden bg-brand px-6 py-14 text-center text-white sm:px-12 lg:py-20">
          <svg aria-hidden="true" viewBox="0 0 100 100" className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 text-white/[0.07]" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M50 4l46 46-46 46L4 50z" /><path d="M50 22l28 28-28 28-28-28z" /></svg>
          <h2 className="relative mx-auto max-w-2xl font-display text-[1.35rem] font-semibold leading-[1.55] sm:text-2xl sm:leading-[1.5] lg:text-[1.75rem]">{c.title}</h2>
          <p className="relative mx-auto mt-5 max-w-xl text-white/90">{c.body}</p>
          <div className="relative mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ButtonLink href={`/${locale}/contact`} variant="light">{c.cta}</ButtonLink>
            {wa && <ButtonLink href={wa} external variant="ghostLight"><MessageCircle className="h-4 w-4" aria-hidden="true" />{c.whatsapp}</ButtonLink>}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
