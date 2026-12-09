import type { Dictionary } from "@/locales/en";

type Leaves<T, P extends string = ""> = {
  [K in keyof T & string]: T[K] extends string ? `${P}${K}` : Leaves<T[K], `${P}${K}.`>;
}[keyof T & string];

export type TranslationKey = Leaves<Dictionary>;
export type TFunction = (key: TranslationKey, vars?: Record<string, string | number>) => string;

/** Replaces {name} placeholders. Unknown placeholders are left untouched. */
export function interpolate(text: string, vars?: Record<string, string | number>): string {
  return vars ? text.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m)) : text;
}

/**
 * Builds a translate function over a (already fallback-merged) dictionary.
 * Safe at runtime: an unknown key returns the key itself instead of throwing.
 */
export function createT(dict: Dictionary): TFunction {
  return (key, vars) => {
    const value = key.split(".").reduce<unknown>((acc, part) => (acc && typeof acc === "object" ? (acc as Record<string, unknown>)[part] : undefined), dict);
    return typeof value === "string" ? interpolate(value, vars) : key;
  };
}
