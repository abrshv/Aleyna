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
  phoneE164: "",
  /** PLACEHOLDER: WhatsApp number, same format as phoneE164. */
  whatsappE164: "",
  /** PLACEHOLDER: public contact email address. */
  email: "",
  /** PLACEHOLDER: exact street address (not invented). */
  streetAddress: "",
  /** Exact showroom map pin supplied for ALEYNA Turkish Furniture. */
  latitude: 13.48054617415847,
  longitude: 39.45459182826004,
  /** Opens the exact showroom coordinates in Google Maps. */
  mapsUrl: "https://www.google.com/maps/@?api=1&map_action=map&center=13.48054617415847%2C39.45459182826004&zoom=19&basemap=satellite",
  /** PLACEHOLDER: opening hours (not invented). */
  openingHours: "",
  /** PLACEHOLDER: social profile URLs. */
  social: { facebook: "", instagram: "", tiktok: "", telegram: "" },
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
