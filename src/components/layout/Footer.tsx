import Link from "next/link";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { business, telHref, whatsappHref } from "@/config/business";
import { getCategories } from "@/data/catalogue";
import { categoryLabel } from "@/lib/sheets/normalize";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/locales/en";
import { LanguageLinks } from "./LanguageSwitcher";
import { Logo } from "./Logo";
const socials = [
  ["Facebook", business.social.facebook], ["Instagram", business.social.instagram],
  ["TikTok", business.social.tiktok], ["Telegram", business.social.telegram],
] as const;
export async function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const { footer, nav, brand, categories: categoryNames } = dict;
  const furnitureDesignsLabel = ({
    en: "Furniture Designs",
    am: "የቤት ዕቃ ዲዛይኖች",
    ti: "ንድፊ ኣቑሑት ገዛ",
  } as const)[locale];
  const catalogueCategories = await getCategories();
  const tel = telHref();
  const wa = whatsappHref();
  const links = [
    { href: "", label: nav.home }, { href: "/collections", label: nav.collections }, { href: "/furniture-designs", label: furnitureDesignsLabel }, { href: "/about", label: nav.about },
    { href: "/custom-made", label: nav.custom }, { href: "/contact", label: nav.contact },
  ];
  const linkCls = "underline-offset-4 hover:text-white hover:underline";
  const h = "text-xs font-semibold uppercase tracking-[0.2em] text-white";
  return (
    <footer className="bg-charcoal text-white/80">
      <div className="mx-auto grid max-w-site gap-12 px-5 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:px-8">
        <div>
          <Logo locale={locale} name={brand.name} tagline={brand.tagline} />
          <p className="mt-5 max-w-xs text-sm">{footer.about}</p>
          <h2 className={`${h} mt-8`}>{footer.socialTitle}</h2>
          <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
            {socials.map(([name, url]) => (
              <li key={name}>
                {url ? <a href={url} className={linkCls} target="_blank" rel="noopener noreferrer">{name}</a> : <span className="text-white/45" title={footer.notConfigured}>{name}</span>}
              </li>
            ))}
          </ul>
        </div>
        <nav aria-label={footer.explore}>
          <h2 className={h}>{footer.explore}</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {links.map((link) => <li key={link.href}><Link href={`/${locale}${link.href}`} className={linkCls}>{link.label}</Link></li>)}
          </ul>
          <h2 className={`${h} mt-8`}>{footer.languageTitle}</h2>
          <div className="mt-4"><LanguageLinks locale={locale} /></div>
        </nav>
        <nav aria-label={footer.collectionsTitle}>
          <h2 className={h}>{footer.collectionsTitle}</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {catalogueCategories.map((category) => (
              <li key={category.key}><Link href={`/${locale}/collections/${category.slug}`} className={linkCls}>
                {categoryLabel(category, locale, categoryNames[category.key])}
              </Link></li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className={h}>{footer.contactTitle}</h2>
          <ul className="mt-4 space-y-3.5 text-sm">
            <li className="flex items-start gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />{footer.location}</li>
            <li className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              {tel ? <a href={tel} className={linkCls}>{footer.phone}</a> : <span>{footer.phone}: {footer.notConfigured}</span>}
            </li>
            <li className="flex items-start gap-3">
              <MessageCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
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
