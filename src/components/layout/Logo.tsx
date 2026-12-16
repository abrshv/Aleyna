import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/locales/en";

type LogoProps = {
  locale: Locale;
  brand: Dictionary["brand"];
  variant?: "header" | "footer";
};

/** Uses the supplied ALEYNA emblem with language-aware brand text. */
export function Logo({ locale, brand, variant = "header" }: LogoProps) {
  const isFooter = variant === "footer";
  const isEnglish = locale === "en";

  return (
    <Link
      href={`/${locale}`}
      aria-label={`${brand.name} ${brand.tagline}`}
      className={`group inline-flex shrink-0 items-center gap-2.5 rounded-sm ${isFooter ? "text-white" : "text-white"}`}
    >
      <Image
        src={isFooter ? "/images/aleyna-symbol-footer.svg" : "/images/aleyna-symbol-header.svg"}
        alt=""
        width={56}
        height={56}
        priority={!isFooter}
        className={`shrink-0 object-contain transition-transform duration-500 group-hover:rotate-[6deg] ${isFooter ? "h-11 w-11" : "h-10 w-10 sm:h-11 sm:w-11"}`}
      />
      <span className="min-w-0 leading-none">
        <span
          className={`block font-display ${isFooter ? "text-[1.18rem]" : "text-[1.28rem]"} font-semibold leading-tight ${isEnglish ? "tracking-[0.12em]" : "tracking-normal"} text-white`}
        >
          {brand.name}
        </span>
        <span
          className={`mt-1.5 block font-sans font-medium leading-snug ${isEnglish ? `whitespace-nowrap ${isFooter ? "text-[0.53rem]" : "text-[0.56rem]"} uppercase tracking-[0.17em]` : `max-w-[155px] ${isFooter ? "text-[0.62rem]" : "text-[0.65rem]"} tracking-normal`} ${isFooter ? "text-white/75" : "text-white/90"}`}
        >
          {brand.tagline}
        </span>
      </span>
    </Link>
  );
}
