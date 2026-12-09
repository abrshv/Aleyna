import { describe, expect, it } from "vitest";
import { locales } from "../src/i18n/config";
import { findMissingKeys, getDictionary, mergeWithFallback } from "../src/i18n/get-dictionary";
import { createT, interpolate } from "../src/i18n/translate";
import { switchLocalePath } from "../src/i18n/paths";
import { localizeProduct, pickField, type Product } from "../src/data/products";
import { buildInquiryMessage, isValidPhone, validateInquiry } from "../src/lib/inquiry";

describe("translation files", () => {
  it.each(locales)("%s has no missing or empty keys", (l) => expect(findMissingKeys(l)).toEqual([]));
  it("Amharic and Tigrinya contain Ethiopic text and differ from English", () => {
    for (const l of ["am", "ti"] as const) {
      const d = getDictionary(l);
      expect(d.nav.home).toMatch(/[\u1200-\u137F]/);
      expect(d.nav.home).not.toBe(getDictionary("en").nav.home);
    }
  });
});

describe("fallback", () => {
  it("uses the base value for missing or blank keys, keeps present ones", () => {
    const base = { a: "A", b: { c: "C", d: "D" } };
    expect(mergeWithFallback(base, { a: "  ", b: { c: "x" } })).toEqual({ a: "A", b: { c: "x", d: "D" } });
    expect(mergeWithFallback(base, undefined)).toEqual(base);
  });
  it("t() interpolates and returns the key for unknown keys", () => {
    const t = createT(getDictionary("en"));
    expect(t("catalogue.resultCount", { count: 3 })).toBe("3 products");
    expect(t("nope.nothing" as never)).toBe("nope.nothing");
    expect(interpolate("{x} {y}", { x: 1 })).toBe("1 {y}");
  });
});

describe("language switching paths", () => {
  it.each([
    ["/en/collections", "am", "/am/collections"],
    ["/am/collections/sofas", "ti", "/ti/collections/sofas"],
    ["/ti", "en", "/en"],
    ["/en/custom-made", "ti", "/ti/custom-made"],
  ] as const)("%s -> %s", (p, l, out) => expect(switchLocalePath(p, l)).toBe(out));
});

describe("product translation fallback", () => {
  const p: Product = { id: "1", slug: "x", category: "sofas", name_en: "Sofa", name_am: "ሶፋ", description_en: "Soft" };
  it("uses the language's own fields", () => expect(pickField(p, "name", "am")).toEqual({ text: "ሶፋ", lang: "am", fallback: false }));
  it("falls back to English when a translation is missing", () => expect(localizeProduct(p, "ti").name).toEqual({ text: "Sofa", lang: "en", fallback: true }));
  it("falls back for descriptions and returns null when none exist", () => {
    expect(pickField(p, "description", "am")?.lang).toBe("en");
    expect(pickField({ ...p, description_en: undefined }, "description", "am")).toBeNull();
  });
  it("uses the slug when no name exists at all", () => expect(pickField({ ...p, name_en: "", name_am: "" }, "name", "ti")?.text).toBe("x"));
});

describe("inquiry validation", () => {
  it("accepts valid phones and rejects bad ones", () => {
    expect(isValidPhone("+251 91 234 5678")).toBe(true);
    expect(isValidPhone("abc")).toBe(false);
    expect(isValidPhone("123")).toBe(false);
  });
  it("returns translation keys for errors", () => {
    const e = validateInquiry({ name: "", phone: "12", message: "short" }, { requireType: true });
    expect(e.name?.key).toBe("form.errors.required");
    expect(e.phone?.key).toBe("form.errors.phone");
    expect(e.message?.key).toBe("form.errors.tooShort");
    expect(e.furnitureType?.key).toBe("form.errors.chooseType");
    expect(validateInquiry({ name: "A", phone: "0911223344", message: "A long enough message" })).toEqual({});
  });
  it("builds a WhatsApp message skipping empty lines", () => {
    expect(buildInquiryMessage("Hi", [["Name", "A"], ["Dim", " "]])).toBe("Hi\n\nName: A");
  });
});
