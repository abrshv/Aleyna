import { describe, expect, it } from "vitest";
import { normalizeInternationalNumber } from "@/config/business";

describe("business phone configuration validation", () => {
  it("accepts an international phone number with country code", () => {
    expect(normalizeInternationalNumber("251911223344")).toBe("251911223344");
  });

  it("accepts an optional leading plus and normalizes it away", () => {
    expect(normalizeInternationalNumber("+251911223344")).toBe("251911223344");
  });

  it("rejects blanks, malformed strings and numbers outside E.164 length", () => {
    expect(normalizeInternationalNumber("")).toBeNull();
    expect(normalizeInternationalNumber("call me")).toBeNull();
    expect(normalizeInternationalNumber("1234567")).toBeNull();
    expect(normalizeInternationalNumber("1234567890123456")).toBeNull();
  });
});
