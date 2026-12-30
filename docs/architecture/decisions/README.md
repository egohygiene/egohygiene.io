# Decision index

High-level decisions live in root [DECISIONS.md](../../../DECISIONS.md). Its
ADR-0001–ADR-0004 sequence is distinct from the implementation filenames below.
Use full paths/links and titles in issues, handoffs and provenance.

| Record | Role / recorded status | Implementation evidence at the 2026-10-13 snapshot |
| --- | --- | --- |
| [0000 — Recording decisions](0000-record-architecture-decisions.md) | Documentation practice and source requirements | Context update in [PR #72](https://github.com/egohygiene/egohygiene.io/pull/72) |
| [0001 — pnpm workspaces](0001-use-pnpm-workspaces.md) | Empty reserved scaffold | Tool use is visible in configuration; no rationale is recorded here yet |
| [0002 — Turborepo](0002-use-turborepo.md) | Empty reserved scaffold | Configuration presence is not a completed ADR |
| [0003 — Tokens and semantic themes](0003-design-token-architecture.md) | Accepted record of the existing implementation | Record filled in PR #72; describes existing token/theme code |
| [0004 — Fourthwall local preview](0004-adapt-fourthwall-for-local-store-preview.md) | Accepted for the synthetic local preview | Present on main `1c635ea2af5b254c8cd1200f479585fd941b2c33`; live qualification remains separate |
| [0005 — Portable store domain](0005-portable-store-domain.md) | Accepted for the local architecture checkpoint | Implementation `08a092b1b576abf9c4b7ea182ec423a586ed5b34` in draft PR #72; browser proof pending |
| [0006 — Ego Hygiene identity and staged store launch](0006-store-launch-direction.md) | Accepted discussion direction on 2026-10-16; delivery/ownership unresolved | Documentation on `docs/store-launch-direction-20261016`; no deployment or storefront migration at that historical checkpoint |
| [0007 — One canonical V1 storefront](0007-canonical-storefront-owner.md) | Accepted in #75 with both ownership PRs merged | Pinned comparison and preservation plan; no code migration or deployment |
| [0008 — Curated storefront views](0008-curated-storefront-views.md) | Accepted; #62 checkpoints A/B/C merged in PR #78 on 2026-10-17 | Ordered editorial and artist/song references over one public catalog; merge receipt in current handoff |
| [0009 — One locale runtime](0009-single-locale-runtime.md) | Merged in #85 on 2026-10-22; browser qualification remains | Registry/runtime plus router-bound selection, native language control and interface messages; C review tooling is merged; browser acceptance remains; English is the only public locale |
| [0010 — Versioned catalog localization](0010-versioned-catalog-localization.md) | Merged in #86 on 2026-10-22; #65 A/B/C implementation and #34 contract retained | Strict v2 contract/migration plus selected-language presentation/search; C integration fixtures are retained; final browser qualification remains |
| [0011 — Reviewed product readiness](0011-reviewed-product-readiness.md) | Implemented for review under #38 / bounded #9 | Catalog v3 qualification, adjacent migration and customer disclosures; no actual activation |
| [0012 — Static public route rendering](0012-static-public-route-rendering.md) | Implemented and locally reviewed through #91 C in draft #95; browser/host acceptance remains | Shared React/Vite routes and frozen public inputs, 26 rendered pages/ten sitemap entries, shared metadata and deterministic hydration; local raw/HTTP checks and preview-route fix recorded in C; aggregate-size, hosted and browser gaps remain |

| [0013 — Shared constrained Markdown](0013-shared-safe-markdown.md) | Implemented/locally verified in #50 draft #99; unmerged, browser acceptance deferred | One CommonMark/HAST boundary for docs React and HTML-helper output; literal HTML, explicit URL policy, strict optional metadata |
| [0014 — Standalone store retirement](0014-standalone-store-retirement.md) | Read-only archive selected under #100, with platform records retained in place | Recoverable inactive source/history, MIT notice, public issue/PR records and all 16 backlog dispositions before retirement |
| [0015 — Explicit component styles](0015-explicit-component-styles.md) | Implemented in merged #103; browser acceptance remains | Storybook owns declared package imports; visualization owns its stylesheet over themes; standalone consumer proves isolation |
| [0016 — Website references and listing evidence](0016-website-reference-and-listing-boundary.md) | Proposed/selected under #34 | Optional v1 public recording references, derived design/product work links and exact listing bindings; private canonical contracts remain separate |
| [0017 — Portable Intelligence export](0017-portable-intelligence-export.md) | Proposed producer interface; source implementation only | Isolated Intelligence components/models, explicit reviewed origin/base and sealed ordinary review artifact; hosting/catalog reconciliation and runtime qualification remain separate |

[ADR 0024 — Preview environments and infrastructure ownership](0024-preview-environments.md) records the #21 decision to defer Pulumi and use a static candidate with host-native routing.

[ADR 0023 — Static release candidates](0023-static-release-candidate.md) proposes isolated validation, version ownership and reproducible preparation in #195.

[ADR 0022 — Rehearse static hosting](0022-static-host-rehearsal.md) proposes a local Worker trial for #21, #89 A and #96 A; no resources or release.

This table records a dated delivery snapshot, not live merge status. Refresh the
[current handoff](../../context/current-state.md) and GitHub before resuming.
Preserve intent/rationale here and implementation results in the owning receipt.

[ADR0018 — Knowledge source boundary](0018-knowledge-source-boundary.md) is proposed for the experimental issue23 package; implementation does not ratify semantic data or publish the package.

[ADR0019 — Blog/feed foundation](0019-blog-feed-foundation.md) is proposed for the private issue11 article and RSS/Atom projection contract; no real posts, public routes or feeds are activated.

[ADR 0020 — Commerce foundation](0020-commerce-foundation.md) proposes retaining static delivery and provider-confirmed options for #61 and #69.

[ADR 0021 — Studio draft variants](0021-studio-draft-variants.md) proposes private draft options without creating sellable variants for #163.

[ADR 0025 — Consent and optional scripts](0025-consent.md) evaluates c15t and the isolated permission checks for #19.

[ADR 0026 — Visitor privacy and environmental evidence](0026-measurement.md) keeps analytics off under #13.

[ADR 0027 — Funding the public work](0027-funding.md) proposes a self-funded baseline pending owner review under #14.
