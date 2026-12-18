import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";

type LogoProps = {
  locale: Locale;
  variant?: "header" | "footer";
};

const localizedTagline: Record<Locale, string> = {
  en: "Turkish Furniture",
  am: "የቱርክ የቤት ዕቃ",
  ti: "ቱርካዊ ኣቑሑት ገዛ",
};

const localizedBrandName: Record<Locale, string> = {
  en: "ALEYNA",
  am: "አለይና",
  ti: "ኣልይና",
};

/** Keeps the brand name and descriptor aligned with the selected language. */
export function Logo({ locale, variant = "header" }: LogoProps) {
  const isFooter = variant === "footer";
  const tagline = localizedTagline[locale];

  return (
    <Link
      href={"/" + locale}
      aria-label={localizedBrandName[locale] + " " + tagline}
      className="inline-flex shrink-0 items-center gap-2.5 rounded-sm focus-visible:outline-offset-4"
    >
      <Image
        src="/images/logo-mark-white.webp"
        alt=""
        width={96}
        height={96}
        priority={!isFooter}
        className={isFooter ? "h-12 w-12 shrink-0 object-contain" : "h-10 w-10 shrink-0 object-contain"}
      />
      <span className="flex min-w-0 flex-col">
        <span className={isFooter
          ? "font-display text-2xl font-semibold leading-none tracking-[0.14em] text-white"
          : "font-display text-xl font-semibold leading-none tracking-[0.14em] text-white"}>
          {localizedBrandName[locale]}
        </span>
        <span className={"mt-1 whitespace-nowrap text-[0.62rem] font-semibold text-white/90 " + (locale === "en" ? "uppercase tracking-[0.13em]" : "tracking-normal")}>
          {tagline}
        </span>
      </span>
    </Link>
  );
}
