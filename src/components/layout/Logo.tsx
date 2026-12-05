import Link from "next/link";
import type { Locale } from "@/i18n/config";

export function Logo({ locale, name, tagline }: { locale: Locale; name: string; tagline: string }) {
  return (
    <Link href={`/${locale}`} className="flex items-center gap-3 text-white" aria-label={`${name} ${tagline}`}>
      <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M20 2l18 18-18 18L2 20z" />
        <path d="M13 22v-4a2 2 0 012-2h10a2 2 0 012 2v4M12 22h16v5H12zM14 27v2M26 27v2" strokeWidth="1.7" />
      </svg>
      <span className="leading-none">
        <span className="block font-display text-xl font-semibold tracking-wide">{name}</span>
        <span className="mt-1 block text-[0.6rem] uppercase tracking-[0.18em] opacity-90">{tagline}</span>
      </span>
    </Link>
  );
}
