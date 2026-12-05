import Link from "next/link";
import type { Locale } from "@/i18n/config";

/** Original mark: a diamond containing an "A" whose crossbar reads as a sofa back. */
export function Logo({ locale, name, tagline }: { locale: Locale; name: string; tagline: string }) {
  return (
    <Link href={`/${locale}`} className="group flex items-center gap-3 text-white" aria-label={`${name} ${tagline}`}>
      <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0 transition-transform duration-500 group-hover:rotate-[8deg]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
        <path d="M20 2l18 18-18 18L2 20z" />
        <path d="M13.5 28L20 12l6.5 16M15.8 23h8.4" />
      </svg>
      <span className="leading-none">
        <span className="block font-display text-[1.4rem] font-semibold tracking-[0.12em]">{name}</span>
        <span className="mt-1.5 block whitespace-nowrap text-[0.56rem] uppercase tracking-[0.2em] text-white/90">{tagline}</span>
      </span>
    </Link>
  );
}
