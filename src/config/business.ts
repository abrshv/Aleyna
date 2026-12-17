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
  /** PLACEHOLDER: international format with country code, e.g. 2519XXXXXXXX. */
  phoneE164: "251986775164",
  /** PLACEHOLDER: WhatsApp number, same format as phoneE164. */
  whatsappE164: "251986775164",
  /** PLACEHOLDER: public contact email address. */
  email: "abrshg33@gmail.com",
  /** PLACEHOLDER: exact street address (not invented). */
  streetAddress: "",
  /** Verified showroom coordinates from the supplied Google Maps location. */
  mapCoordinates: { latitude: 13.4805879, longitude: 39.4545703 },
  /** Google Maps directions destination for the showroom. */
  mapsUrl: "https://www.google.com/maps/dir/?api=1&destination=13.4805879%2C39.4545703&travelmode=driving",
  /** PLACEHOLDER: opening hours (not invented). */
  openingHours: "",
  /** PLACEHOLDER: social profile URLs. */
  social: { facebook: "https://www.facebook.com/abrsh.dagnew", instagram: "", tiktok: "https://www.tiktok.com/@abrsh.space", telegram: "https://t.me/AbrshTele" },
  /** PLACEHOLDER: production domain, used for canonical and product inquiry URLs. */
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? (process.env.NODE_ENV === "production" ? "https://aleyna3.netlify.app" : "http://localhost:3000"),
} as const;

/** Accept a valid international phone number, optionally with a leading +. */
export function normalizeInternationalNumber(value: string): string | null {
  const candidate = value.trim().replace(/^\+/, "");
  return /^\d{8,15}$/.test(candidate) ? candidate : null;
}

export const telHref = () => {
  const number = normalizeInternationalNumber(business.phoneE164);
  return number ? `tel:+${number}` : null;
};

export const whatsappHref = (message?: string) => {
  const number = normalizeInternationalNumber(business.whatsappE164);
  return number
    ? `https://wa.me/${number}${message ? `?text=${encodeURIComponent(message)}` : ""}`
    : null;
};
