/**
 * Central business configuration.
 * Empty strings are PLACEHOLDERS: no real value has been supplied yet.
 * The site hides phone/WhatsApp/map links until valid values are set.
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
  /** PLACEHOLDER: public Google Maps URL for the verified showroom location. */
  mapsUrl: "",
  /** PLACEHOLDER: opening hours (not invented). */
  openingHours: "",
  /** PLACEHOLDER: social profile URLs. */
  social: { facebook: "", instagram: "", tiktok: "", telegram: "" },
  /** PLACEHOLDER: production domain, used for canonical and product inquiry URLs. */
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? (process.env.NODE_ENV === "production" ? "https://aleyna3.netlify.app" : "http://localhost:3000"),
} as const;

export const telHref = () => (business.phoneE164 ? `tel:+${business.phoneE164}` : null);
export const whatsappHref = (message?: string) =>
  business.whatsappE164
    ? `https://wa.me/${business.whatsappE164}${message ? `?text=${encodeURIComponent(message)}` : ""}`
    : null;
