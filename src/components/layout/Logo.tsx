import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";

type LogoProps = {
  locale: Locale;
  variant?: "header" | "footer";
};

/**
 * Uses the exact supplied ALEYNA wordmark artwork.
 * The English brand name and "TURKISH FURNITURE" are baked into both images
 * and are intentionally independent of the selected site language.
 */
export function Logo({ locale, variant = "header" }: LogoProps) {
  const isFooter = variant === "footer";

  return (
    <Link
      href={`/${locale}`}
      aria-label="ALEYNA Turkish Furniture"
      className="inline-flex shrink-0 items-center rounded-sm focus-visible:outline-offset-4"
    >
      <Image
        src={isFooter ? "/images/aleyna-logo-footer.webp" : "/images/aleyna-logo-header.webp"}
        alt=""
        width={420}
        height={isFooter ? 122 : 123}
        priority={!isFooter}
        className={isFooter
          ? "h-auto w-[min(260px,100%)]"
          : "h-auto w-[clamp(150px,17vw,205px)]"}
      />
    </Link>
  );
}
