// Adapted from Store's money.ts. See docs/migration/legacy-source-ledger.md
// and docs/migration/store-retirement/LICENSE-MIT.txt for the original license.
import type { StorePreviewVariant } from "../store/domain/index.ts";

type Price = StorePreviewVariant["price"];

/** Call only after eligibility filtering. Never compare different currencies. */
export function previewMinimum(
  variants: readonly Pick<StorePreviewVariant, "price">[],
): Price | undefined {
  let minimum: Price | undefined;
  for (const { price } of variants) {
    if (
      !Number.isFinite(price.amount) ||
      price.amount < 0 ||
      !/^[A-Z]{3}$/.test(price.currency) ||
      (minimum && price.currency !== minimum.currency)
    )
      return undefined;
    if (!minimum || price.amount < minimum.amount) minimum = price;
  }
  return minimum;
}

export function createPreviewFormatter(locale: string) {
  const currencies = new Map<string, Intl.NumberFormat>();
  return (value: number, currency: string) => {
    if (!Number.isFinite(value) || value < 0) throw new RangeError("Invalid preview amount");
    let formatter = currencies.get(currency);
    if (!formatter) {
      formatter = new Intl.NumberFormat(locale, { style: "currency", currency });
      currencies.set(currency, formatter);
    }
    return formatter.format(value);
  };
}
