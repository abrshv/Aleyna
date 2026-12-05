import Link from "next/link";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { business, telHref, whatsappHref } from "@/config/business";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";

export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const { footer, nav, brand } = dict;
  const tel = telHref();
  const wa = whatsappHref();
  const links = [
    { href: "/collections", label: nav.collections },
    { href: "/about", label: nav.about },
    { href: "/custom-made", label: nav.custom },
    { href: "/contact", label: nav.contact },
  ];
  const linkCls = "underline-offset-4 hover:underline";

  return (
    <footer className="bg-charcoal text-white/85">
      <div className="mx-auto grid max-w-site gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-3 lg:px-8">
        <div>
          <p className="font-display text-2xl text-white">{brand.name}</p>
          <p className="mt-1 text-xs uppercase tracking-[0.18em] text-white/60">{brand.tagline}</p>
          <p className="mt-4 max-w-xs text-sm">{footer.about}</p>
        </div>
        <nav aria-label={footer.explore}>
          <h2 className="font-medium text-white">{footer.explore}</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={`/${locale}${l.href}`} className={linkCls}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="font-medium text-white">{footer.contactTitle}</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-center gap-2.5"><MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />{footer.location}</li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              {tel ? <a href={tel} className={linkCls}>{footer.phone}</a> : <span>{footer.phone}: {footer.notConfigured}</span>}
            </li>
            <li className="flex items-center gap-2.5">
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              {wa ? <a href={wa} className={linkCls} target="_blank" rel="noopener noreferrer">{footer.whatsapp}</a> : <span>{footer.whatsapp}: {footer.notConfigured}</span>}
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-5 text-center text-xs text-white/60">
        © {new Date().getFullYear()} {business.name}. {footer.rights}
      </div>
    </footer>
  );
}
