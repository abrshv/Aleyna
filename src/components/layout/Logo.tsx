import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";

type LogoProps = {
  locale: Locale;
  variant?: "header" | "footer";
};

/** Fixed English brand lockup. The name and descriptor are part of the logo. */
export function Logo({ locale, variant = "header" }: LogoProps) {
  const isFooter = variant === "footer";

  return (
    <Link
      href={`/${locale}`}
      className={`group inline-flex items-center gap-3 ${isFooter ? "rounded-sm bg-white px-3 py-2.5 text-charcoal" : "text-white"}`}
      aria-label="ALEYNA Turkish Furniture"
    >
      <Image
        src={isFooter ? "/images/logo-mark-black.webp" : "/images/logo-mark-white.webp"}
        alt=""
        width={44}
        height={44}
        priority={!isFooter}
        className={`h-10 w-10 shrink-0 object-contain transition-transform duration-500 group-hover:rotate-[8deg] `}
      />
      <span className="leading-none">
        <span className={`block font-display text-[1.4rem] font-semibold tracking-[0.12em] ${isFooter ? "text-charcoal" : "text-white"}`}>
          ALEYNA
        </span>
        <span className={`mt-1.5 block whitespace-nowrap text-[0.56rem] uppercase tracking-[0.2em] ${isFooter ? "text-charcoal/75" : "text-white/90"}`}>
          TURKISH FURNITURE
        </span>
      </span>
    </Link>
  );
}
