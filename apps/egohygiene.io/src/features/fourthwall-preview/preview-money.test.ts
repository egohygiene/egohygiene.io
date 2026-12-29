import { describe, expect, it } from "vitest";
import { createPreviewFormatter, previewMinimum } from "./preview-money";

const variant = (amount: number, currency = "USD") => ({ price: { amount, currency } });

describe("Store money migration", () => {
  it("retains the original USD example and uses the preview locale", () => {
    const usd = createPreviewFormatter("en-US");
    expect(usd(24, "USD")).toBe("$24.00");
    expect(usd(24, "JPY")).toBe("¥24");
    expect(createPreviewFormatter("de-DE")(8.5, "EUR")).toMatch(/^8,50\s€/);
  });
  it("retains the earliest minimum and represents no price without a value", () => {
    const first = variant(0);
    expect(previewMinimum([variant(24), first, variant(0)])).toBe(first.price);
    expect(previewMinimum([])).toBeUndefined();
  });
  it("rejects ambiguous or invalid comparisons", () => {
    expect(previewMinimum([variant(5), variant(2, "CAD")])).toBeUndefined();
    expect(previewMinimum([variant(1, "")])).toBeUndefined();
    for (const amount of [NaN, Infinity, -Infinity, -1]) {
      expect(previewMinimum([variant(1), variant(amount)])).toBeUndefined();
      expect(() => createPreviewFormatter("en-US")(amount, "USD")).toThrow(RangeError);
    }
  });
});
