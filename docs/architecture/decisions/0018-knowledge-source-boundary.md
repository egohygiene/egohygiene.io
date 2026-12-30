# ADR 0018: Private experimental knowledge package boundary

Status: Proposed; implemented for review under issue23.

The schema package owns the strict v1 structural contract and inferred types.
The private `@egohygiene/knowledge` workspace package owns deterministic queries
over supplied validated records. Content parsing and React presentation stay
with their existing owners. The website feature consumes an empty authored
dataset; no canonical ontology or creator approval is inferred from scaffolding.

Public queries expose only reviewed/public nodes and relationships whose
endpoints are visible. Draft/private source still validates before filtering.
Membership cycles fail; ordinary relationship cycles remain valid and traversal
has explicit depth/result budgets. Synthetic input requires explicit opt-in.

This source API is experimental, not a published stable package. Legacy data
adoption, real term/synapse routes, semantic review, JSON distribution and public
release remain follow-up acceptance under issue23. No database or React runtime
is added to the query package. The isolated fixture proves bundler consumption
of package exports outside workspace aliases; it is not registry-install proof.

## Static review · 30 December 2026

[Inventory and migration](../../development/knowledge-inventory-23.md)
record which inputs are missing. The app now projects terms, Synapses and
pillars from the same typed, visibility-filtered index. The static review
uses only the explicit synthetic fixture. The public registry stays empty.
`node scripts/review-knowledge.mjs` emits an isolated noindex folder under
test-results. Serve that directory alone on loopback and visit `/glossary`.
No browser script, production route or database is required. The static
renderer rejects duplicate destinations. Missing and filtered slugs have
no document. Related links are deduplicated by public identity even when
the source edges run both ways.

Run `node --test tests/tooling/knowledge-{boundary,review}.test.mjs` and
`pnpm test:unit KnowledgePages` for package isolation, link and empty cases.
Continue to defer public distribution under #18 and reviewed routing under
#22 until an attributed corpus has been accepted. Retire the preview by
removing the local output folder. Never copy it into the website build.
