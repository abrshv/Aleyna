/**
 * Central business configuration.
 * Empty strings are PLACEHOLDERS: no real value has been supplied yet.
 * The site hides phone/WhatsApp links until a value is set. See BUSINESS_CONFIGURATION.md.
 */
export const business = {
  name: "ALEYNA Turkish Furniture",
  city: "Mekelle",
  region: "Tigray",
  country: "Ethiopia",

  /** PLACEHOLDER: international format without "+" or spaces, e.g. "2519XXXXXXXX". */
  phoneE164: "",
  /** PLACEHOLDER: WhatsApp number, same format as phoneE164. */
  whatsappE164: "",
  /** PLACEHOLDER: exact street address (not invented). */
  streetAddress: "",
  /** PLACEHOLDER: opening hours (not invented). */
  openingHours: "",
  /** PLACEHOLDER: social profile URLs. */
  social: { facebook: "", instagram: "", tiktok: "", telegram: "" },

  /** PLACEHOLDER: production domain, used for canonical URLs. Set NEXT_PUBLIC_SITE_URL in production. */
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
} as const;

/** Public path of a real hero photo, e.g. "/images/hero.jpg". null = show the built-in illustration. */
export const heroImage: { src: string; width: number; height: number } | null = null;

export const telHref = () => (business.phoneE164 ? `tel:+${business.phoneE164}` : null);
export const whatsappHref = () => (business.whatsappE164 ? `https://wa.me/${business.whatsappE164}` : null);
