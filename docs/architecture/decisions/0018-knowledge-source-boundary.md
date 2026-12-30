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

## Optional chakra discovery · #111

The v1 knowledge record stays unchanged. The optional
[Synapse projection](../../../packages/schemas/schemas/synapse-discovery.schema.json)
maps an existing reviewed public Synapse ID to its original publication date.
Omit the association for no label. An association needs one to seven distinct
IDs, an author review and a public-safe receipt reference. Keep actual review
material private. Synthetic receipts exercise validation only. Never infer an
association, convert a personal reflection or equate a receipt string with
human approval. Missing publication records sort last, ties by immutable
slug. Category tags and pillar relationships read the same index.

Version `egohygiene.chakras/v1` uses stable English IDs as slugs. It presents
one spiritual lens inspired by Pūrṇānanda’s [Ṣaṭcakranirūpaṇa](https://www.wisdomlib.org/hinduism/book/shat-cakra-nirupana-english),
a description of six centers and the lotus above them. Traditions vary.
The order is Root, Sacral, Navel, Heart, Throat, Brow and Crown. The English
navigation labels and original writing prompts are editorial aids. The
[definitions](../../../packages/knowledge/src/index.ts) include the Sanskrit
names. No health, diagnostic or scientific interpretation is intended.
A changed meaning or identifier requires a new version and author review.

The static review includes /chakras, its seven detail paths, /synapses and
category and pillar filters. Page one uses the base path, then /page/2 etc.
Every result links to /synapses/{slug}. The 12 numbered pillars and sample
categories are test identities only. Approved corpus and release stay under
#23 and #22. Start the review with `node tests/knowledge-review/serve.mjs`
and run `pnpm exec playwright test --config=tests/knowledge-review/playwright.config.ts`.

## Term recordings · #112

The [optional v1 projection](../../../packages/schemas/schemas/term-media.schema.json)
connects one first-party recording to reviewed terms and optional Synapses by
ID. Every referenced node must be visible. The source owner records artist
credit, provenance, review date, permitted use and distinct creator and
independent review references. Keep identities, signed agreements and masters
outside the public projection. Validate the receipts and the exact approved
files independently before release. The schema checks structure only.

The static builder rejects bad input. The optional website adapter can omit
a failed projection and retain ordinary definitions. A link-only clearance
cannot carry a preview. The first-party canonical URL is always
`/recordings/{id}`. A playable entry also needs a local, matching audio file
and caption asset. Missing assets leave the recording link and credit.
Revoke by removing the projection entry, preview and captions, rebuilding
and confirming expiry across any deployed caches.

After explicit Play, a small local script attaches the file and caption
sources and hands focus to native controls. A closed disclosure pauses
the file. The direct link remains available without scripting or on error.
Setting preload alone allowed early WebKit requests in local testing.
No third-party players, requests, playback telemetry or automatic starts.

Only the offline review includes the synthetic rights references, two
non-musical wind effects made by the existing Flow Lab fixture and their
text descriptions. These examples grant no rights over a creator recording.
Run `node --test tests/tooling/term-media.test.mjs`, `pnpm test:unit TermAudio`
and the browser checks above. Author-approved content, transcripts and
deployment remain separate from the local software acceptance.
