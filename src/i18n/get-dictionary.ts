import type { Locale } from "./config";
import { en, type DeepPartial, type Dictionary } from "@/locales/en";
import { am } from "@/locales/am";
import { ti } from "@/locales/ti";

const overrides: Record<Locale, DeepPartial<Dictionary>> = { en, am, ti };

/** Deep merge: any missing or empty string in `over` falls back to the English `base` value. */
export function mergeWithFallback<T>(base: T, over: unknown): T {
  if (typeof base === "string") return (typeof over === "string" && over.trim() !== "" ? over : base) as T;
  if (base && typeof base === "object") {
    const o = (over && typeof over === "object" ? over : {}) as Record<string, unknown>;
    return Object.fromEntries(Object.entries(base).map(([k, v]) => [k, mergeWithFallback(v, o[k])])) as T;
  }
  return base;
}

/** Always returns a complete dictionary. Missing keys in am/ti fall back to English. */
export const getDictionary = (locale: Locale): Dictionary => mergeWithFallback(en, overrides[locale]);

/** Leaf keys (dot paths) that are missing or empty in a locale file. Used by tests and `npm run i18n:check`. */
export function findMissingKeys(locale: Locale): string[] {
  const out: string[] = [];
  const walk = (base: unknown, over: unknown, path: string) => {
    if (typeof base === "string") {
      if (typeof over !== "string" || over.trim() === "") out.push(path);
    } else if (base && typeof base === "object") {
      for (const [k, v] of Object.entries(base)) walk(v, (over as Record<string, unknown> | undefined)?.[k], path ? `${path}.${k}` : k);
    }
  };
  walk(en, overrides[locale], "");
  return out;
}
