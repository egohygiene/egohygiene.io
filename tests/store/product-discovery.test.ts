import assert from "node:assert/strict";
import test from "node:test";
import {
  getStoreListingBinding,
  type StoreListingContext,
} from "../../packages/schemas/src/store-listing.ts";
import { parseStoreCatalog, storeEntrySchema } from "../../packages/schemas/src/store.ts";
import { projectProduct } from "../../scripts/product-discovery.mts";
import {
  createCheckoutHandoffInputs,
  CHECKOUT_HANDOFF_FIXTURE as fixture,
} from "../checkout-handoff/inputs.ts";
import { qualifySyntheticRoute, SYNTHETIC_STORE_DISCLOSURES } from "./fixtures/readiness.ts";

const asOf = "2026-12-29T14:00:00Z";
function example(kind: "live" | "preview" | "unavailable" = "live") {
  const { sources, routes } = createCheckoutHandoffInputs();
  const price = { amountMinor: 105, currency: "CAD", authority: "provider-checkout" } as const;
  const entries = sources.map(({ value }) => storeEntrySchema.parse(value));
  const live = entries.find((item) => item.id === fixture.live.id);
  assert(live?.kind === "product" && live.purchase.state === "live");
  live.purchase.displayPrice = price;
  const route = qualifySyntheticRoute(
    routes[0],
    live,
    entries.filter((item) => item.id === fixture.designId),
  );
  const catalog = parseStoreCatalog(
    entries.map((value) => ({ value, source: value.id })),
    [route],
  );
  const id = fixture[kind].id;
  const context: StoreListingContext = {
    target: "website",
    websiteOrigin: "https://example.org",
    sourceCommit: "e".repeat(40),
    buildSha256: "f".repeat(64),
    projectionSha256: "a".repeat(64),
    assets: [{ src: fixture.artworkPath, sha256: "d".repeat(64) }],
  };
  const binding = getStoreListingBinding(catalog, id, context);
  const review = { reviewedAt: "2026-12-28T01:00:00Z", reviewerId: "test-reviewer" };
  const website = { schemaVersion: 1, state: "approved", review, productId: id, binding };
  const facts = { seller: "Fictional seller", availability: "InStock" };
  const provider = {
    facts: { ...facts },
    listing: {
      ...website,
      state: "observed",
      binding: getStoreListingBinding(catalog, live.id, { ...context, target: "provider" }),
      observation: {
        destination: fixture.checkoutUrl,
        result: "published",
        observedAt: "2026-12-28T18:00:00Z",
        validUntil: "2026-12-30T00:00:00Z",
        evidenceId: "fixture-proof",
      },
    },
  };
  const page = {
    version: 1,
    canonical: context.websiteOrigin + fixture[kind].path,
    indexable: true,
    title: fixture[kind].title,
    description: live.description,
    image: context.websiteOrigin + fixture.artworkPath,
    checkout:
      kind === "live"
        ? {
            href: fixture.checkoutUrl,
            facts,
            price: { ...price },
            policies: { ...SYNTHETIC_STORE_DISCLOSURES },
          }
        : null,
  };
  const approved = { version: 1, website, provider: kind === "live" ? provider : null };
  return {
    page,
    approved,
    context,
    project: () => projectProduct(catalog, context, approved, page, asOf),
  };
}
test("a reviewed unavailable product describes its approved artwork without an offer", () => {
  const { project, page } = example("unavailable");
  const result = project();
  assert(result);
  assert.equal(result.jsonLd.name, page.title);
  assert.equal(result.jsonLd.image, page.image);
  assert.equal(result.jsonLd.offers, undefined);
  assert.equal(result.policies, null);
  assert.equal(example("preview").project(), null);
});
test("version 1 hands off only visible product and offer facts", () => {
  const { project, page } = example();
  const result = project();
  assert(result?.jsonLd.offers);
  assert.equal(result.jsonLd["@id"], page.canonical + "#" + fixture.live.id);
  assert.deepEqual(result.jsonLd.offers, {
    "@type": "Offer",
    "@id": page.canonical + "#test-handoff-37a-route",
    url: page.canonical,
    seller: { "@type": "Organization", name: "Fictional seller" },
    price: "1.05",
    priceCurrency: "CAD",
    availability: "https://schema.org/InStock",
  });
  assert.deepEqual(result.policies, SYNTHETIC_STORE_DISCLOSURES);
  assert.doesNotMatch(
    JSON.stringify(result),
    /draft-sentinel|fourthwall|test-reviewer|providerVariantId|fixture-proof|potentialAction|buildSha/,
  );
});
test("changed page or artwork and stale listing bindings withhold product data", () => {
  for (const field of ["title", "description", "canonical", "image"] as const) {
    const x = example();
    x.page[field] += "-new";
    assert.equal(x.project(), null);
  }
  const x = example();
  x.context.buildSha256 = "a".repeat(64);
  assert.equal(x.project(), null);
  const y = example();
  y.page.indexable = false;
  assert.equal(y.project(), null);
});
test("missing evidence, policy drift, mismatched seller, stock, price or expiry suppress only the offer", () => {
  for (const mutate of [
    (x: ReturnType<typeof example>) => {
      x.approved.provider = null;
    },
    (x: ReturnType<typeof example>) => {
      x.page.checkout = null;
    },
    (x: ReturnType<typeof example>) => {
      x.page.checkout!.facts.seller = "Someone else";
    },
    (x: ReturnType<typeof example>) => {
      x.page.checkout!.facts.availability = "OutOfStock";
    },
    (x: ReturnType<typeof example>) => {
      x.approved.provider!.listing.observation.validUntil = asOf;
    },
    (x: ReturnType<typeof example>) => {
      x.page.checkout!.href += "?source=test";
    },
    (x: ReturnType<typeof example>) => {
      Object.assign(x.page.checkout!.price, { amountMinor: 500 });
    },
    (x: ReturnType<typeof example>) => {
      Object.assign(x.page.checkout!.policies, { supportUrl: "https://example.org/mismatch" });
    },
  ]) {
    const x = example();
    mutate(x);
    const result = x.project();
    assert(result);
    assert.equal(result.jsonLd.offers, undefined);
  }
});
test("reject unsupported versions and unapproved extra properties", () => {
  const x = example();
  x.page.version = 2;
  assert.throws(x.project);
  const y = example();
  Object.assign(y.approved, { privateReceipt: true });
  assert.throws(y.project);
});
