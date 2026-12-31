"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Check, Globe } from "lucide-react";
import { localeNames, locales, type Locale } from "@/i18n/config";
import { switchLocalePath } from "@/i18n/paths";

const LOCALE_SCROLL_KEY = "aleyna:locale-scroll:v1";

type LocaleScrollSnapshot = {
  destination: string;
  sectionIndex: number;
  sectionTop: number;
  scrollY: number;
};

/** Navigates to the equivalent page in another language and keeps the current section in view. */
function useSwitch() {
  const pathname = usePathname();
  const router = useRouter();
  const hrefFor = (l: Locale) => switchLocalePath(pathname, l);

  useEffect(() => {
    let snapshot: LocaleScrollSnapshot | null = null;

    try {
      const saved = window.sessionStorage.getItem(LOCALE_SCROLL_KEY);
      if (!saved) return;
      snapshot = JSON.parse(saved) as LocaleScrollSnapshot;
      window.sessionStorage.removeItem(LOCALE_SCROLL_KEY);
    } catch {
      window.sessionStorage.removeItem(LOCALE_SCROLL_KEY);
      return;
    }

    if (snapshot.destination !== pathname) return;

    let firstFrame = 0;
    let secondFrame = 0;

    // Wait for the translated route to commit before finding its matching section.
    firstFrame = window.requestAnimationFrame(() => {
      secondFrame = window.requestAnimationFrame(() => {
        const sections = Array.from(document.querySelectorAll<HTMLElement>("main section"));
        const matchingSection = snapshot && snapshot.sectionIndex >= 0
          ? sections[snapshot.sectionIndex]
          : undefined;

        if (matchingSection && snapshot) {
          const currentTop = matchingSection.getBoundingClientRect().top;
          const restoredY = window.scrollY + currentTop - snapshot.sectionTop;
          window.scrollTo({ top: Math.max(0, restoredY), behavior: "instant" });
        } else if (snapshot) {
          window.scrollTo({ top: Math.max(0, snapshot.scrollY), behavior: "instant" });
        }
      });
    });

    return () => {
      window.cancelAnimationFrame(firstFrame);
      window.cancelAnimationFrame(secondFrame);
    };
  }, [pathname]);

  const onClick = (l: Locale, after?: () => void) => (e: React.MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();

    const destination = hrefFor(l);
    if (destination === pathname) {
      after?.();
      return;
    }

    const headerBottom = document.querySelector("header.site-header")?.getBoundingClientRect().bottom ?? 0;
    const anchorY = Math.min(window.innerHeight - 1, headerBottom + 32);
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main section"));
    const sectionIndex = sections.findIndex((section) => {
      const bounds = section.getBoundingClientRect();
      return bounds.top <= anchorY && bounds.bottom > anchorY;
    });
    const activeSection = sectionIndex >= 0 ? sections[sectionIndex] : undefined;

    const snapshot: LocaleScrollSnapshot = {
      destination,
      sectionIndex,
      sectionTop: activeSection?.getBoundingClientRect().top ?? 0,
      scrollY: window.scrollY,
    };

    try {
      window.sessionStorage.setItem(LOCALE_SCROLL_KEY, JSON.stringify(snapshot));
    } catch {
      // Navigation still works if browser storage is unavailable.
    }

    router.push(`${destination}${window.location.search}${window.location.hash}`, { scroll: false });
    after?.();
  };

  return { hrefFor, onClick };
}

export function LanguageSwitcher({ locale, label }: { locale: Locale; label: string }) {
  const { hrefFor, onClick } = useSwitch();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: MouseEvent) => ref.current && !ref.current.contains(e.target as Node) && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("mousedown", onDown); };
  }, []);

  return (
    <div ref={ref} className="relative">
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-haspopup="true" aria-label={`${label}: ${localeNames[locale].native}`}
        className="flex items-center gap-1.5 rounded-ui px-2 py-2 text-sm font-medium text-white hover:bg-white/10">
        <Globe className="h-4 w-4" aria-hidden="true" />
        <span className="sm:hidden">{localeNames[locale].short}</span>
        <span className="hidden sm:inline" lang={locale}>{localeNames[locale].native}</span>
      </button>
      {open && (
        <ul className="absolute right-0 z-50 mt-2 w-44 overflow-hidden rounded-card bg-white py-1 text-charcoal shadow-lg ring-1 ring-black/5">
          {locales.map((l) => (
            <li key={l}>
              <Link href={hrefFor(l)} lang={l} hrefLang={l} onClick={onClick(l, () => setOpen(false))} aria-current={l === locale ? "true" : undefined}
                className="flex items-center justify-between px-4 py-2.5 text-sm hover:bg-ivory">
                {localeNames[l].native}
                {l === locale && <Check className="h-4 w-4 text-brand" aria-hidden="true" />}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** Language links for the footer (column) and the mobile menu (inline). */
export function LanguageLinks({ locale, inline = false, onNavigate }: { locale: Locale; inline?: boolean; onNavigate?: () => void }) {
  const { hrefFor, onClick } = useSwitch();
  return (
    <ul className={inline ? "flex flex-wrap gap-2" : "space-y-2.5 text-sm"}>
      {locales.map((l) => (
        <li key={l}>
          <Link href={hrefFor(l)} lang={l} hrefLang={l} onClick={onClick(l, onNavigate)} aria-current={l === locale ? "true" : undefined}
            className={inline
              ? "block rounded-ui border border-stone px-4 py-2 text-sm text-charcoal transition-colors hover:border-brand hover:text-brand aria-[current=true]:border-brand aria-[current=true]:bg-brand aria-[current=true]:font-semibold aria-[current=true]:text-white"
              : "underline-offset-4 hover:underline aria-[current=true]:font-semibold aria-[current=true]:text-white"}>
            {localeNames[l].native}
          </Link>
        </li>
      ))}
    </ul>
  );
}
