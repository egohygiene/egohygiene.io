/** Website W04 review projection. Never import private listing evidence into the browser. */
import { isDeepStrictEqual } from "node:util";
import { z } from "zod";
import { getStorePurchaseAction, type StoreCatalog } from "../packages/schemas/src/store.ts";
import {
  createStoreListingEvidenceSchema,
  getStoreListingEvidenceStatus,
  type StoreListingContext,
} from "../packages/schemas/src/store-listing.ts";
import {
  storeDisplayPriceSchema,
  storeRouteDisclosuresSchema,
} from "../packages/schemas/src/store-readiness.ts";

const facts = z.strictObject({
  seller: z.string().trim().min(1),
  availability: z.enum(["InStock", "OutOfStock", "PreOrder"]),
});
const visiblePage = z.strictObject({
  version: z.literal(1),
  canonical: z.string(),
  indexable: z.boolean(),
  title: z.string(),
  description: z.string(),
  image: z.string().nullable(),
  checkout: z
    .strictObject({
      href: z.string(),
      facts,
      price: storeDisplayPriceSchema,
      policies: storeRouteDisclosuresSchema,
    })
    .nullable(),
});
const evidence = createStoreListingEvidenceSchema();
const approval = z.strictObject({
  version: z.literal(1),
  website: evidence,
  provider: z.strictObject({ listing: evidence, facts }).nullable(),
});

function reviewedOffer(
  catalog: StoreCatalog,
  current: StoreListingContext,
  review: z.infer<typeof approval>,
  page: z.infer<typeof visiblePage>,
  asOf: string,
) {
  const visible = page.checkout;
  const productId = review.website.productId;
  const observed = review.provider;
  if (
    !visible ||
    !observed ||
    observed.listing.productId !== productId ||
    !isDeepStrictEqual(observed.facts, visible.facts) ||
    getStoreListingEvidenceStatus(
      catalog,
      observed.listing,
      { ...current, target: "provider" },
      asOf,
    ) !== "observed"
  )
    return;
  const binding = observed.listing.binding?.offer;
  const action = getStorePurchaseAction(catalog, productId);
  const price = binding?.displayPrice;
  if (
    !binding ||
    !price ||
    action.kind !== "external" ||
    action.href !== visible.href ||
    !isDeepStrictEqual(visible.price, price) ||
    !isDeepStrictEqual(action.disclosures, visible.policies)
  )
    return;
  // All currently supported display currencies have two fractional digits.
  const digits = String(price.amountMinor).padStart(3, "0");
  return {
    offer: {
      "@type": "Offer",
      "@id": page.canonical + "#" + binding.route.id,
      url: page.canonical,
      seller: { "@type": "Organization", name: visible.facts.seller },
      availability: "https://schema.org/" + visible.facts.availability,
      price: digits.slice(0, -2) + "." + digits.slice(-2),
      priceCurrency: price.currency,
    },
    policies: visible.policies,
  };
}

/** Inputs are the approved public review and the independent page observation at the same build.
 * A missing offer is meaningful. Never infer price, stock or seller from a checkout URL. */
export function projectProduct(
  catalog: StoreCatalog,
  current: StoreListingContext,
  reviewInput: unknown,
  pageInput: unknown,
  asOf: string,
) {
  const page = visiblePage.parse(pageInput);
  if (!page.indexable || current.target !== "website") return null;
  const review = approval.parse(reviewInput);
  const site = review.website;
  const status = getStoreListingEvidenceStatus(catalog, site, current, asOf);
  if (
    (status !== "approved" && status !== "observed") ||
    !site.binding ||
    site.binding.destination !== page.canonical
  )
    return null;
  const product = site.binding.catalog.entries.find((entry) => entry.id === site.productId);
  if (
    product?.kind !== "product" ||
    product.purchase.state === "preview" ||
    product.title !== page.title ||
    product.description !== page.description
  )
    return null;
  if (
    page.image &&
    !site.binding.artwork.some(
      (asset) => asset.src && asset.sha256 && current.websiteOrigin + asset.src === page.image,
    )
  )
    return null;
  const offer = reviewedOffer(catalog, current, review, page, asOf);
  return {
    version: 1,
    policies: offer?.policies ?? null,
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "Product",
      "@id": page.canonical + "#" + site.productId,
      url: page.canonical,
      name: page.title,
      description: page.description,
      ...(page.image ? { image: page.image } : {}),
      ...(offer ? { offers: offer.offer } : {}),
    },
  } as const;
}
