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
  { name: "Facebook", url: business.social.facebook, icon: "facebook" },
  { name: "Instagram", url: business.social.instagram, icon: "instagram" },
  { name: "TikTok", url: business.social.tiktok, icon: "tiktok" },
  { name: "Telegram", url: business.social.telegram, icon: "telegram" },
] as const;

/** Inline brand marks avoid importing social-brand icons from lucide-react. */
function SocialIcon({ name }: { name: (typeof socials)[number]["icon"] }) {
  const common = {
    viewBox: "0 0 24 24",
    className: "h-[18px] w-[18px]",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  switch (name) {
    case "facebook":
      return <svg {...common} fill="currentColor" stroke="none"><path d="M13.6 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.4-.1-2.4 0-4.1 1.5-4.1 4.2v2.3H7.7v3.1h2.7v8h3.2Z" /></svg>;
    case "instagram":
      return <svg {...common}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.8" r="1" fill="currentColor" stroke="none" /></svg>;
    case "tiktok":
      return <svg {...common} fill="currentColor" stroke="none"><path d="M14.2 3h3.1c.2 1.8 1.3 3.2 3.2 3.7v3.2a8.1 8.1 0 0 1-3.2-1.2v6.4a6 6 0 1 1-6-6h.6v3.3a2.8 2.8 0 1 0 2.3 2.7V3Z" /></svg>;
    case "telegram":
      return <svg {...common} fill="currentColor" stroke="none"><path d="m21.6 4.2-3.2 15.1c-.2 1.1-.9 1.3-1.8.8l-5-3.7-2.4 2.3c-.3.3-.5.5-1 .5l.4-5.1 9.3-8.4c.4-.4-.1-.6-.6-.2L5.8 12.7.9 11.2c-1.1-.4-1.1-1.1.2-1.6L20.2 2.3c.9-.3 1.7.2 1.4 1.9Z" /></svg>;
  }
}

export async function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const { footer, nav, categories: categoryNames, brand } = dict;
  const furnitureDesignsLabel = ({
    en: "Furniture Designs",
    am: "የቤት ዕቃ ዲዛይኖች",
    ti: "ንድፊ ኣቑሑት ገዛ",
  } as const)[locale];
  const catalogueCategories = await getCategories();
  const tel = telHref();
  const wa = whatsappHref();
  const links = [
    { href: "", label: nav.home }, { href: "/collections", label: nav.collections },
    { href: "/furniture-designs", label: furnitureDesignsLabel }, { href: "/about", label: nav.about },
    { href: "/custom-made", label: nav.custom }, { href: "/contact", label: nav.contact },
  ];
  const linkCls = "underline-offset-4 hover:text-white hover:underline";
  const h = "text-xs font-semibold uppercase tracking-[0.2em] text-white";

  return (
    <footer className="bg-[#1a1a1a] text-white/90">
      <div className="mx-auto grid max-w-site gap-12 px-5 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:px-8">
        <div>
          <Logo locale={locale} variant="footer" />
          <p className="mt-5 max-w-xs text-sm">{footer.about}</p>
          <h2 className={`${h} mt-8`}>{footer.socialTitle}</h2>
          <ul className="mt-4 flex flex-wrap items-center gap-3">
            {socials.map(({ name, url, icon }) => (
              <li key={name} className="group">
                {url ? (
                  <a
                    href={url}
                    aria-label={name}
                    title={name}
                    className="grid h-11 w-11 place-items-center rounded-full border border-white bg-white text-black shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#e40a18] hover:bg-[#e40a18] hover:text-white transition-all hover:-translate-y-0.5 hover:border-[#e40a18] hover:bg-[#e40a18] hover:text-white"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="grid h-5 w-5 place-items-center"><SocialIcon name={icon} /></span>
                  </a>
                ) : (
                  <span
                    aria-label={`${name}: ${footer.notConfigured}`}
                    title={`${name}: ${footer.notConfigured}`}
                    className="grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-white bg-white text-black shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#e40a18] hover:bg-[#e40a18] hover:text-white group-hover:border-[#e40a18] group-hover:bg-[#e40a18] group-hover:text-white"
                  >
                    <span className="grid h-5 w-5 place-items-center"><SocialIcon name={icon} /></span>
                  </span>
                )}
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
              <li key={category.key}>
                <Link href={`/${locale}/collections/${category.slug}`} className={linkCls}>
                  {categoryLabel(category, locale, categoryNames[category.key])}
                </Link>
              </li>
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
        © {new Date().getFullYear()} {locale === "en" ? business.name : brand.name}. {footer.rights}
      </div>
    </footer>
  );
}
