# Commerce foundation decision and verification

December 12, 2026 · #61, #69, #92 · proposed for merge

## Decision

Keep the existing static React storefront and reviewed hosted links. Extend
[ADR 0005](../architecture/decisions/0005-portable-store-domain.md) with the
[checkout decision](../architecture/decisions/0020-commerce-foundation.md).
The design goal is to publish a small mixed-provider collection without running
order processing or committing the artist to another subscription.

| Criterion | Existing storefront | Shopify Hydrogen |
| --- | --- | --- |
| Reuse | Current catalog v3, curation, local artwork, router, gallery and static HTML | [React Router storefront tooling](https://shopify.dev/docs/storefronts/headless/hydrogen) and Shopify Storefront API clients |
| Hosting and upkeep | Build on Node 24 and serve static files. Maintain schema, localization and links here | Maintain a Shopify catalog mapping, API versions and server runtime on Oxygen or compatible hosting |
| Language | Existing locale context, field-level fallback, translated labels and canonical URLs | [Markets and localization](https://shopify.dev/docs/storefronts/headless/hydrogen/markets) would need mapping to existing language and fallback behavior |
| Checkout | Separate approved provider destinations, disabled by default | Shopify cart and checkout suit a Shopify-first business. Fourthwall links would still need their own review |
| License and costs | Installed React, React DOM, Router, Vite and Zod manifests declare MIT. No added software license fee, subscription or new hosting required for this local work | [Hydrogen source and license](https://github.com/Shopify/hydrogen) (MIT). A live store requires a suitable [Shopify plan](https://www.shopify.com/pricing), with processing and any external hosting charges assessed separately |
| Tradeoff | The provider must confirm choices, price, availability and fulfillment | Integrated checkout could justify a future migration if Shopify becomes the chosen authority |

No vendor code, assets or templates copied. No additional notices or dependency
changes. Existing distribution obligations stay with #59. Merchant charges and
hosting are unqualified until #38 and #89. Only the retained option was run.

## Reproduce the decision

Run from the repository root with the locked toolchain and Playwright Chromium.

1. Run `pnpm check`, `pnpm typecheck:all` and `pnpm catalog:test`. The framework-free
   consumer in `tests/store/domain-consumer.test.ts` uses the same domain entry
   for Fourthwall and the disabled alternate fulfillment adapter. Neither mock
   summary authorizes buying.
2. Run `node tests/checkout-handoff/run.mts`. In an isolated catalog, open the
   direct route and then the collection, navigate to its product, reload,
   select the second option by keyboard or touch and follow the exact reviewed
   URL. The destination is intercepted. Inspect the two captures and reports
   under `test-results/checkout-handoff`. Back, reload, preview and unavailable
   cases must never start a purchase.
3. Run `pnpm test:unit apps/egohygiene.io/src/features/store apps/egohygiene.io/src/features/merch-studio`
   for translated and source-language options, purchase eligibility and draft
   behavior. Run `pnpm test:tooling` for server storage and build boundaries.
4. Run `pnpm build`, then `pnpm test:store store.spec.ts store-motion storefront-journey store-artist`
   and `node tests/store-qualification/artifacts.mts`. The latter still fails
   the eight existing limits. Keep these results separate from #37.

## Comparison with main

At 935ee11 the test started on the product and used one reviewed variant.
At 7d75b37 the collection and two variants exercise the same link. Native radio
controls use translated labels and local selection. They send no variant, cart
or price. Preview and unavailable products render no option controls. No shipped
route is live. The fixture uses synthetic data at 390 and 1280 CSS px.

| Emitted asset | Baseline raw / gzip | Candidate raw / gzip |
| --- | ---: | ---: |
| JavaScript | 667327 / 182325 | 667768 / 182435 |
| CSS | 115586 / 21637 | 115789 / 21675 |

Gzip level 9, bytes. The build rendered 45 pages. All 65 files were checked.
JS, CSS, documents and total size each exceed raw and compressed limits (#52).
The focused runs passed 177 catalog tests, 160 tooling tests, 78 store/studio
unit cases, 47 production browser cases, two studio journeys and both intercepted
handoffs. The compiler and workspace checks passed. No hosted or native pass
is inferred.

## Cleanup and next owners

The [bounded sweep](../development/bounded-sweep-92.md) already covers the
Storybook 10.6.2 change and retired dependencies. #87 merged, #73 closed
unmerged. Root manifests currently declare 252 dependencies and 142 development
dependencies. The website directly uses three external runtime packages and
nine workspace packages. Keep optional experiments with #15/#16. No new version
change was justified. The localization fixture now writes the intended input once,
avoiding stale overlay files. Local and server draft adapters share validation.

For #162, `ConnectedMerchStudio` takes the existing auth and storage interfaces.
`scripts/private-merch-drafts.mts` implements storage with Node SQLite on a private
persistent volume outside source and public files. A trusted host must resolve a
fresh owner principal for every operation. SQLite is server-only. Default local
review retains demo identity and browser storage. Keep real sign-in, remote API,
backup and cross-device testing open with #162/#96/#89. Reassess caching then.
For #34 the public app consumes only validated public inputs. No private records,
crosswalks or runtime imports are needed. Real adoption and art remain #115/#116.
