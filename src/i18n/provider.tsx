"use client";

import { createContext, useContext, useMemo } from "react";
import type { Locale } from "./config";
import { createT, type TFunction } from "./translate";
import type { Dictionary } from "@/locales/en";

type Ctx = { locale: Locale; dict: Dictionary; t: TFunction };
const I18nContext = createContext<Ctx | null>(null);

/** Gives client components access to the active locale, dictionary and `t()`. */
export function I18nProvider({ locale, dict, children }: { locale: Locale; dict: Dictionary; children: React.ReactNode }) {
  const value = useMemo(() => ({ locale, dict, t: createT(dict) }), [locale, dict]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): Ctx {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside <I18nProvider>");
  return ctx;
}
