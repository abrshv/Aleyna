import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";

type LogoProps = {
  locale: Locale;
  variant?: "header" | "footer";
};

/** Uses the supplied ALEYNA SVG wordmarks with a cropped viewBox so the full
 * logo fills its display area. The brand lettering remains in English. */
export function Logo({ locale, variant = "header" }: LogoProps) {
  const isFooter = variant === "footer";

  return (
    <Link
      href={`/${locale}`}
      aria-label="ALEYNA Turkish Furniture"
      className="inline-flex shrink-0 items-center rounded-sm focus-visible:outline-offset-4"
    >
      <Image
        src={isFooter ? "/images/aleyna-logo-footer.svg" : "/images/aleyna-logo-header.svg"}
        alt="ALEYNA Turkish Furniture"
        width={1440}
        height={420}
        priority={!isFooter}
        className={isFooter
          ? "h-auto w-[min(260px,100%)]"
          : "h-auto w-[clamp(150px,17vw,205px)]"}
      />
    </Link>
  );
}
