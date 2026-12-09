import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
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
  const link = "underline-offset-4 hover:text-brand hover:underline";
  const rows = [
    { Icon: MapPin, label: c.addressLabel, value: <>{business.streetAddress && <span>{business.streetAddress}<br /></span>}{footer.location}</> },
    { Icon: Phone, label: footer.phone, value: tel ? <a href={tel} className={link}>+{business.phoneE164}</a> : footer.notConfigured },
    { Icon: MessageCircle, label: footer.whatsapp, value: wa ? <a href={wa} target="_blank" rel="noopener noreferrer" className={link}>+{business.whatsappE164}</a> : footer.notConfigured },
    ...(business.openingHours ? [{ Icon: Clock, label: c.hoursLabel, value: <>{business.openingHours}</> }] : []),
  ];
  return (
    <>
      <PageHeader eyebrow={c.eyebrow} title={c.title} subtitle={c.subtitle} />
      <section className="mx-auto grid max-w-site gap-12 px-5 py-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:px-8 lg:py-20">
        <div>
          <h2 className="font-display text-2xl">{c.infoTitle}</h2>
          <ul className="mt-6 space-y-6">
            {rows.map(({ Icon, label, value }) => (
              <li key={label} className="flex gap-4">
                <Icon className="mt-1 h-5 w-5 shrink-0 text-brand" strokeWidth={1.6} aria-hidden="true" />
                <div><p className="text-xs font-semibold uppercase tracking-[0.16em] text-walnut">{label}</p><p className="mt-1 text-charcoal/85">{value}</p></div>
              </li>
            ))}
          </ul>
        </div>
        <div className="border border-stone bg-white p-6 sm:p-9">
          <h2 className="font-display text-2xl">{c.formTitle}</h2>
          <p className="mb-7 mt-2 text-sm text-charcoal/70">{c.formIntro}</p>
          <InquiryForm mode="contact" />
        </div>
      </section>
    </>
  );
}
