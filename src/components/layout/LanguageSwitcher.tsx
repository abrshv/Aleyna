"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Check, Globe } from "lucide-react";
import { localeNames, locales, type Locale } from "@/i18n/config";

/** Switches language while staying on the same page (swaps the first path segment). */
export function LanguageSwitcher({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const rest = pathname.split("/").slice(2).join("/");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onClick = (e: MouseEvent) => ref.current && !ref.current.contains(e.target as Node) && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="true"
        aria-label={label}
        className="flex items-center gap-1.5 rounded-ui px-2 py-2 text-sm font-medium text-white hover:bg-white/10"
      >
        <Globe className="h-4 w-4" aria-hidden="true" />
        {localeNames[locale].short}
      </button>
      {open && (
        <ul className="absolute right-0 z-50 mt-2 w-40 overflow-hidden rounded-card bg-white py-1 text-charcoal shadow-lg ring-1 ring-black/5">
          {locales.map((l) => (
            <li key={l}>
              <Link
                href={`/${l}${rest ? `/${rest}` : ""}`}
                lang={l}
                hrefLang={l}
                onClick={() => setOpen(false)}
                aria-current={l === locale ? "true" : undefined}
                className="flex items-center justify-between px-4 py-2.5 text-sm hover:bg-ivory"
              >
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

/** Plain language links for the footer; also stay on the current page. */
export function LanguageLinks({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const rest = pathname.split("/").slice(2).join("/");
  return (
    <ul className="space-y-2.5 text-sm">
      {locales.map((l) => (
        <li key={l}>
          <Link href={`/${l}${rest ? `/${rest}` : ""}`} lang={l} hrefLang={l} aria-current={l === locale ? "true" : undefined} className="underline-offset-4 hover:underline aria-[current=true]:font-semibold aria-[current=true]:text-white">
            {localeNames[l].native}
          </Link>
        </li>
      ))}
    </ul>
  );
}
