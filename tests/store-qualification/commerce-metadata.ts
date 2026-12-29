import assert from "node:assert/strict";

// Also inspect mixed-case MIME types and JSON-LD scripts carrying a profile parameter.
export const jsonLdScripts = 'script[type*="application/ld+json" i]';

const commerceType =
  /(?:^|[/:#])(?:Product|ProductGroup|ProductModel|IndividualProduct|Offer|AggregateOffer|OfferCatalog|OfferForPurchase|BuyAction|SellAction|OrderAction|PayAction|CheckoutAction|AddToCartAction)$/iu;
const commerceProperty = /(?:^|[/:#])(?:offers|makesOffer|itemOffered|checkoutPageURLTemplate)$/iu;

function checkTypes(value: unknown, pathname: string) {
  for (const type of Array.isArray(value) ? value : [value]) {
    assert.ok(typeof type === "string", `Invalid JSON-LD type: ${pathname}`);
    assert.doesNotMatch(type.trim(), commerceType, `Unapproved commerce type ${type}: ${pathname}`);
  }
}

/** Check inline structured data without executing scripts or resolving remote contexts. */
export function assertDescriptiveMetadata(pathname: string, blocks: readonly string[]) {
  if (pathname.startsWith("/store/products/")) {
    assert.equal(blocks.length, 0, `No JSON-LD approved for fictional products: ${pathname}`);
  }
  for (const block of blocks) {
    // The reviver visits every field, including lists, @graph and nested actions.
    const root: unknown = JSON.parse(block, (key, value: unknown) => {
      assert.doesNotMatch(
        key,
        commerceProperty,
        `Unapproved commerce property ${key}: ${pathname}`,
      );
      if (key === "@type") checkTypes(value, pathname);
      return value;
    });
    assert.ok(root && typeof root === "object", `Expected a JSON-LD object or array: ${pathname}`);
  }
}
