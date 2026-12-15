import Link from "next/link";
import { Facebook, Instagram, MapPin, MessageCircle, Music2, Phone, Send } from "lucide-react";
import { business, telHref, whatsappHref } from "@/config/business";
import { getCategories } from "@/data/catalogue";
import { categoryLabel } from "@/lib/sheets/normalize";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/locales/en";
import { LanguageLinks } from "./LanguageSwitcher";
import { Logo } from "./Logo";

const socials = [
  { name: "Facebook", url: business.social.facebook, Icon: Facebook },
  { name: "Instagram", url: business.social.instagram, Icon: Instagram },
  { name: "TikTok", url: business.social.tiktok, Icon: Music2 },
  { name: "Telegram", url: business.social.telegram, Icon: Send },
] as const;

export async function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const { footer, nav, categories: categoryNames } = dict;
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
    <footer className="bg-charcoal text-white/80">
      <div className="mx-auto grid max-w-site gap-12 px-5 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:px-8">
        <div>
          <Logo locale={locale} variant="footer" />
          <p className="mt-5 max-w-xs text-sm">{footer.about}</p>
          <h2 className={`${h} mt-8`}>{footer.socialTitle}</h2>
          <ul className="mt-4 flex flex-wrap items-center gap-3">
            {socials.map(({ name, url, Icon }) => (
              <li key={name}>
                {url ? (
                  <a
                    href={url}
                    aria-label={name}
                    title={name}
                    className="grid h-10 w-10 place-items-center rounded-full border border-white/20 text-white/80 transition-colors hover:border-white hover:bg-white/10 hover:text-white"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                  </a>
                ) : (
                  <span
                    aria-label={`${name}: ${footer.notConfigured}`}
                    title={`${name}: ${footer.notConfigured}`}
                    className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-white/35"
                  >
                    <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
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
        © {new Date().getFullYear()} {business.name}. {footer.rights}
      </div>
    </footer>
  );
}
