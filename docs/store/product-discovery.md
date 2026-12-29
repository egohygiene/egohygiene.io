# Product and offer metadata review · W04

Use [projectProduct](../../scripts/product-discovery.mts) with a validated catalog v3,
a website listing context, a version 1 approval, a separate version 1 observation
of the visible page and the review clock. This is an offline comparison for
[#184](https://github.com/egohygiene/egohygiene.io/issues/184). The website has
three fictional product pages and one indexable design. None qualifies as a
public product. The current build therefore emits no commerce JSON-LD.

## Contract for consumers

- Use [#34 listing evidence](../../packages/schemas/src/store-listing.ts)
  from the same source, public projection, artwork and build. Approval or a
  current website observation is required. Match the canonical address, public
  title, description and any displayed local derivative exactly. Compare the
  default-language page. A localized projection needs its own copy binding.
- A null result withholds the product. An unavailable reviewed product can
  have a Product record without an Offer. Preview, non-indexable and stale
  pages cannot produce either record. Malformed inputs fail validation.
- For an offer, require a current observation of the same provider listing.
  Review the seller organization and stock state with the visible checkout
  facts. Require the catalog's qualified external link, price, currency and
  all three customer destinations to match. Never infer stock from a URL.
  A mismatch or unknown fact withholds the offer. Recheck by the observation
  expiry and before every handoff to the public generator.
- The result contains a schema.org object and separate customer policy links.
  Stable identifiers use canonical fragments with existing product and route
  IDs. Currency is the reviewed three-letter code. The five supported
  currencies all have two minor digits. The Offer points to the product page
  for human use. No provider inventory, review receipts or executable actions
  appear in the result. Send only the allowed fields to a reviewed renderer,
  never concatenate unchecked strings into a script.
- The caller owns the evidence source and approval of the visible facts.
  The comparison neither authenticates the reviewer nor fetches the provider.
  Extending currencies, seller types or the approval shape needs a new version
  or explicit compatibility tests. Withhold the projection on unsupported data.

## Release check

Run `node --test tests/store/product-discovery.test.ts` for fabricated
availability, human checkout, mismatches and withholding. The normal raw HTML
and browser suites also inspect real build output. Before changing the absence
rule, supply a reviewed real #38 mapping, seller, policy URLs, observation and
visible page. Verify the shared renderer and validator, safe HTML embedding,
hydration, route transitions, removal on withdrawal and served metadata. Do not
copy the private evidence bundle into a browser artifact.
