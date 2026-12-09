import type { TranslationKey } from "@/i18n/translate";

export type InquiryValues = { name: string; phone: string; message: string; furnitureType?: string; dimensions?: string };
export type InquiryErrors = Partial<Record<"name" | "phone" | "message" | "furnitureType", { key: TranslationKey; vars?: Record<string, number> }>>;

const MIN_MESSAGE = 10;
/** Accepts +, digits, spaces, dashes and parentheses; 7 to 15 digits. */
export const isValidPhone = (v: string) => /^[+\d\s()-]+$/.test(v.trim()) && (v.match(/\d/g)?.length ?? 0) >= 7 && (v.match(/\d/g)?.length ?? 0) <= 15;

export function validateInquiry(v: InquiryValues, { requireType = false }: { requireType?: boolean } = {}): InquiryErrors {
  const e: InquiryErrors = {};
  if (!v.name.trim()) e.name = { key: "form.errors.required" };
  if (!v.phone.trim()) e.phone = { key: "form.errors.required" };
  else if (!isValidPhone(v.phone)) e.phone = { key: "form.errors.phone" };
  if (!v.message.trim()) e.message = { key: "form.errors.required" };
  else if (v.message.trim().length < MIN_MESSAGE) e.message = { key: "form.errors.tooShort", vars: { min: MIN_MESSAGE } };
  if (requireType && !v.furnitureType) e.furnitureType = { key: "form.errors.chooseType" };
  return e;
}

/** Plain-text WhatsApp message built from the form values and the already-translated labels. */
export function buildInquiryMessage(intro: string, lines: [label: string, value: string | undefined][]): string {
  return [intro, "", ...lines.filter(([, v]) => v && v.trim()).map(([l, v]) => `${l}: ${v!.trim()}`)].join("\n");
}
