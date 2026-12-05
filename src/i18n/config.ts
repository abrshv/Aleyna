export const locales = ["en", "am", "ti"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const localeNames: Record<Locale, { native: string; short: string }> = {
  en: { native: "English", short: "EN" },
  am: { native: "አማርኛ", short: "አማ" },
  ti: { native: "ትግርኛ", short: "ትግ" },
};

export const isLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v);
