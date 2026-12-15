import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Camera, Mail, MapPin, MessageCircle, Music2, Phone, Send, Users } from "lucide-react";
import { business, telHref, whatsappHref } from "@/config/business";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildMetadata } from "@/i18n/metadata";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { PageHeader } from "@/components/ui/PageHeader";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { contactPage } = getDictionary(locale);
  return buildMetadata({ locale, path: "/contact", title: contactPage.title, description: contactPage.subtitle });
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const { contactPage: c, footer } = getDictionary(locale);
  const tel = telHref();
  const wa = whatsappHref();
  const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(business.email) ? business.email.trim() : "";
  const safeMapsUrl = business.mapsUrl.startsWith("https://") ? business.mapsUrl : "";
  const mapCoordinates = `${business.latitude},${business.longitude}`;
  const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(mapCoordinates)}&t=k&z=19&output=embed`;
  const mapOpenUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(mapCoordinates)}`;

  const contactCards = [
    { Icon: Phone, label: c.callUs, value: tel ? `+${business.phoneE164}` : c.notConfigured, href: tel || undefined },
    { Icon: MessageCircle, label: footer.whatsapp, value: wa ? `+${business.whatsappE164}` : c.notConfigured, href: wa || undefined },
    { Icon: Mail, label: c.emailLabel, value: email || c.notConfigured, href: email ? `mailto:${email}` : undefined },
    {
      Icon: MapPin,
      label: c.addressLabel,
      value: business.streetAddress ? `${business.streetAddress}, ${footer.location}` : footer.location,
      href: safeMapsUrl || undefined,
    },
  ];
  const socialLinks = [
    { name: "Facebook", Icon: Users, href: business.social.facebook.startsWith("https://") ? business.social.facebook : "" },
    { name: "Instagram", Icon: Camera, href: business.social.instagram.startsWith("https://") ? business.social.instagram : "" },
    { name: "TikTok", Icon: Music2, href: business.social.tiktok.startsWith("https://") ? business.social.tiktok : "" },
    { name: "Telegram", Icon: Send, href: business.social.telegram.startsWith("https://") ? business.social.telegram : "" },
  ];

  return (
    <>
      <PageHeader eyebrow={c.eyebrow} title={c.title} subtitle={c.subtitle} />

      <section className="bg-[#f1f4f8]">
        <div className="mx-auto max-w-site px-5 py-10 sm:py-14 lg:px-8">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {contactCards.map(({ Icon, label, value, href }) => {
              const cardContent = (
                <>
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand text-white shadow-sm transition duration-300 group-hover:scale-105 group-hover:bg-brand-dark">
                    <Icon className="h-7 w-7" strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <span className="mt-4 text-base font-semibold text-charcoal">{label}</span>
                  <span className="mt-2 max-w-[240px] break-words text-sm leading-relaxed text-brand">{value}</span>
                </>
              );

              return href ? (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("https://") ? "_blank" : undefined}
                  rel={href.startsWith("https://") ? "noopener noreferrer" : undefined}
                  className="group flex min-h-[226px] flex-col items-center rounded-card border border-stone border-t-4 border-t-brand bg-white px-5 py-7 text-center shadow-[0_8px_24px_rgba(31,41,55,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(31,41,55,0.10)]"
                >
                  {cardContent}
                </a>
              ) : (
                <div
                  key={label}
                  className="group flex min-h-[226px] flex-col items-center rounded-card border border-stone border-t-4 border-t-brand bg-white px-5 py-7 text-center shadow-[0_8px_24px_rgba(31,41,55,0.06)]"
                >
                  {cardContent}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-b border-stone bg-white">
        <div className="mx-auto max-w-site px-5 py-14 sm:py-16 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">ALEYNA</p>
            <h2 className="mt-3 font-display text-3xl font-medium text-charcoal sm:text-4xl">{c.socialTitle}</h2>
            <p className="mt-3 text-sm leading-7 text-charcoal/65 sm:text-base">{c.socialIntro}</p>
          </div>

          <div className="mx-auto mt-9 grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {socialLinks.map(({ name, Icon, href }) => {
              const socialContent = (
                <>
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#fbf0f0] text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                    <Icon className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-charcoal">{name}</span>
                    <span className="mt-1 block text-xs text-charcoal/55">{href ? c.socialVisit : c.socialComingSoon}</span>
                  </span>
                  {href && <ArrowRight className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />}
                </>
              );

              return href ? (
                <a key={name} href={href} target="_blank" rel="noopener noreferrer" className="group flex min-h-[88px] items-center gap-3 rounded-card border border-stone bg-white p-4 transition duration-300 hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-lg">
                  {socialContent}
                </a>
              ) : (
                <div key={name} className="group flex min-h-[88px] items-center gap-3 rounded-card border border-stone bg-white p-4">
                  {socialContent}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-b border-stone bg-[#faf7f5]">
        <div className="mx-auto grid max-w-site gap-8 px-5 py-14 sm:py-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14 lg:px-8">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">{c.formEyebrow}</p>
            <h2 className="mt-3 font-display text-3xl font-medium text-charcoal sm:text-4xl">{c.formTitle}</h2>
            <p className="mt-4 text-sm leading-7 text-charcoal/70 sm:text-base">{c.formIntro}</p>
          </div>

          <div className="rounded-card border border-stone bg-white p-6 shadow-[0_18px_60px_rgba(41,39,36,0.07)] sm:p-9">
            <InquiryForm mode="contact" />
            <p className="mt-5 border-t border-stone pt-4 text-xs leading-relaxed text-charcoal/55">{c.formNote}</p>
          </div>
        </div>
      </section>

      <section className="border-t border-stone bg-white">
        <div className="mx-auto flex max-w-site flex-col gap-4 px-5 py-8 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <div>
            <p className="font-display text-xl text-charcoal">{c.bottomTitle}</p>
            <p className="mt-1 text-sm text-charcoal/65">{c.bottomBody}</p>
          </div>
          <Link href={`/${locale}/furniture-designs`} className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-brand underline-offset-4 hover:underline">
            {c.bottomCta}<ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="border-t border-stone bg-[#f1f4f8]">
        <div className="mx-auto max-w-site px-5 py-14 sm:py-16 lg:px-8 lg:py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">ALEYNA</p>
            <h2 className="mt-3 font-display text-3xl font-medium text-charcoal sm:text-4xl">{c.mapTitle}</h2>
            <p className="mt-4 text-sm leading-7 text-charcoal/70 sm:text-base">{c.mapIntro}</p>
          </div>

          <div className="group relative mt-8 overflow-hidden rounded-card border border-stone bg-white shadow-[0_12px_36px_rgba(31,41,55,0.08)]">
            <iframe
              title={`${business.name} location map`}
              src={mapEmbedUrl}
              className="pointer-events-none block h-[320px] w-full border-0 sm:h-[400px] lg:h-[460px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <a
              href={mapOpenUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${c.mapOpenLink} to ${business.name} in Google Maps`}
              className="absolute inset-0 z-10 flex items-end justify-center p-4 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-[-6px] focus-visible:outline-brand sm:p-6"
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-white/95 px-5 py-3 text-sm font-semibold text-brand shadow-lg backdrop-blur-sm transition duration-200 group-hover:-translate-y-1 group-hover:bg-brand group-hover:text-white">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                {c.mapOpenLink}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </a>
          </div>

          <a
            href={mapOpenUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand underline-offset-4 hover:underline"
          >
            <MapPin className="h-4 w-4" aria-hidden="true" />{c.mapOpenLink}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>
    </>
  );
}
