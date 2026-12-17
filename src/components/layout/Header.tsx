"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { MapPin, Menu, Search, X } from "lucide-react";
import { business } from "@/config/business";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/locales/en";
import { Logo } from "./Logo";
import { LanguageLinks, LanguageSwitcher } from "./LanguageSwitcher";

export function Header({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const pathname = usePathname();
  const [openFor, setOpenFor] = useState<string | null>(null);
  const open = openFor === pathname;
  const setOpen = (v: boolean | ((o: boolean) => boolean)) =>
    setOpenFor((cur) => ((typeof v === "function" ? v(cur === pathname) : v) ? pathname : null));
  const isActive = (href: string) =>
    href === "" ? pathname === `/${locale}` : pathname.startsWith(`/${locale}${href}`);
  const { nav } = dict;
  const locationLabel = ({
    en: "Get directions to ALEYNA",
    am: "ወደ አለይና አቅጣጫ ያግኙ",
    ti: "ናብ ኣለይና ኣንፈት ርኸቡ",
  } as const)[locale];
  const furnitureDesignsLabel = ({
    en: "Furniture Designs",
    am: "የቤት ዕቃ ዲዛይኖች",
    ti: "ንድፊ ኣቑሑት ገዛ",
  } as const)[locale];
  const links = [
    { href: "", label: nav.home },
    { href: "/collections", label: nav.collections },
    { href: "/furniture-designs", label: furnitureDesignsLabel },
    { href: "/about", label: nav.about },
    { href: "/custom-made", label: nav.custom },
    { href: "/contact", label: nav.contact },
  ];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenFor(null);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <>
      <header className="site-header on-brand sticky top-0 z-40 bg-brand shadow-sm">
        <div className="mx-auto flex h-[64px] max-w-site items-center justify-between gap-2 px-3 sm:gap-6 sm:px-5 lg:h-[72px] lg:px-8">
          <div className="header-logo-enter shrink-0">
            <Logo locale={locale} variant="header" />
          </div>
          <nav aria-label={nav.mainNav} className="hidden lg:block">
            <ul className="flex items-center gap-8">
              {links.map((l, index) => (
                <li key={l.href} className="header-nav-enter" style={{ animationDelay: `${130 + index * 65}ms` }}>
                  <Link
                    href={`/${locale}${l.href}`}
                    aria-current={isActive(l.href) ? "page" : undefined}
                    className={`relative block py-1.5 text-xs font-medium uppercase tracking-[0.14em] text-white after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-white after:transition-transform after:duration-300 hover:after:scale-x-100 ${isActive(l.href) ? "after:scale-x-100" : "after:scale-x-0"}`}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="header-controls-enter flex shrink-0 items-center gap-1 text-white">
            <Link href={`/${locale}/collections`} aria-label={nav.search} className="hidden rounded-ui p-2 transition-colors duration-300 hover:bg-white/10 sm:inline-flex">
              <Search className="h-5 w-5" aria-hidden="true" />
            </Link>
            <a
              href={business.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={locationLabel}
              title={locationLabel}
              className="rounded-ui p-2 transition-colors duration-300 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </a>
            <div className="hidden sm:block"><LanguageSwitcher locale={locale} label={nav.language} /></div>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? nav.closeMenu : nav.openMenu}
              className="shrink-0 rounded-ui p-2 transition-colors duration-300 hover:bg-white/10 lg:hidden"
            >
              {open ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      <button
        type="button"
        aria-label={nav.closeMenu}
        tabIndex={open ? 0 : -1}
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-[60] bg-black/45 backdrop-blur-[1px] transition-opacity duration-300 lg:hidden ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
      />

      <aside
        id="mobile-menu"
        role="dialog"
        aria-modal={open || undefined}
        aria-label={nav.mainNav}
        aria-hidden={!open}
        inert={!open}
        className={`fixed inset-y-0 left-0 z-[70] flex h-[100dvh] w-[min(88vw,24rem)] max-w-full flex-col bg-white text-charcoal shadow-2xl transition-transform duration-300 ease-out lg:hidden ${open ? "translate-x-0" : "-translate-x-full pointer-events-none"}`}
      >
        <div className="flex h-[64px] shrink-0 items-center justify-between bg-brand px-5 text-white">
          <Logo locale={locale} variant="header" />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label={nav.closeMenu}
            className="rounded-ui p-2 transition-colors duration-300 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <X className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>
        <nav aria-label={nav.mainNav} className="flex min-h-0 flex-1 flex-col overflow-y-auto bg-white">
          <ul className="px-5 py-3">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={`/${locale}${l.href}`}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(l.href) ? "page" : undefined}
                  className="block border-b border-stone py-3.5 text-sm font-medium uppercase tracking-[0.1em] text-charcoal transition-colors hover:text-brand last:border-0 aria-[current=page]:bg-brand/5 aria-[current=page]:font-semibold aria-[current=page]:text-brand"
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li className="py-4">
              <p className="mb-2.5 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-charcoal/60">{nav.language}</p>
              <LanguageLinks locale={locale} inline onNavigate={() => setOpen(false)} />
            </li>
          </ul>
        </nav>
      </aside>
    </>
  );
}
