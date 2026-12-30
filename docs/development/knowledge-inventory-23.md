# Knowledge source inventory · #23

**Defer intake of all eight named datasets.** The website history contains
no identified copy of the legacy ontology described in
[#23](https://github.com/egohygiene/egohygiene.io/issues/23). Retain the
originals wherever they are held. This review authorizes no deletion,
redistribution or change of meaning. The [knowledge foundation](knowledge-boundary-23.md)
can support an empty index and isolated examples while the owner identifies
the source revision and reviews its contents.

## What was checked

On 30 December 2026 UTC the non-shallow website checkout at
[`4754acc`](https://github.com/egohygiene/egohygiene.io/commit/4754accba3cdecc662e952a24f6bd40d83ba48e7)
had 468 reachable commits and 376 distinct root trees on that revision's
ancestry. Across 113 available local and remote-tracking refs the scan covered
514 commits and 419 distinct root trees. It checked paths at every depth,
including files subsequently removed. A separate check of historical app
and package source names, JS/TS declarations and JSON references looked for
domain models, slug helpers, knowledge queries and ontology terminology.

Reproduce the filename check at the pinned revision. Substitute `--all`
for the commit to include the local refs available at rerun time.

```sh
git log --format=%T 4754accba3cdecc662e952a24f6bd40d83ba48e7 |
  sort -u |
  while read -r tree; do git ls-tree -r --name-only "$tree"; done |
  grep -Ei '(^|/)(manifest|ontology|pillars|relationships|synapses|systems|tags|terms)\.json$' |
  sort -u
```

Only three paths matched. Their first additions establish separate purposes.

| Exact path | Added | Disposition |
| --- | --- | --- |
| `docs/context/manifest.json` | [e7cf858](https://github.com/egohygiene/egohygiene.io/commit/e7cf8581e8ec7d80e221c42e18f034465d245ff3) | Retain for repository context and guidance. |
| `docs/store/reviews/qualification-37/manifest.json` | [60ff62f](https://github.com/egohygiene/egohygiene.io/commit/60ff62f060fe2fa4cb461bee21942f49aa59b1a2) | Retain as store qualification evidence. |
| `docs/migration/store-retirement/manifest.json` | [f85bee4](https://github.com/egohygiene/egohygiene.io/commit/f85bee403f12f4400a68fc76294151fefadb00ba) | Retain as the retired store's preservation inventory. |

This is a bounded search of tracked website history. It cannot rule out
renamed or embedded datasets, unreachable commits, untracked copies or
other repositories. No private source, backup or archive was opened.

## Dispositions and evidence

Each row below awaits an identifiable source and permission to use it.
The proposed mappings follow [ADR 0018](../architecture/decisions/0018-knowledge-source-boundary.md).

| Legacy input | Decision | What to preserve or verify on receipt |
| --- | --- | --- |
| `manifest.json` | Defer | Distinguish release identity, dataset revision, provenance and per-file checksums. Keep private references out of public metadata. |
| `ontology.json` | Defer | Compare classes, relationship definitions and constraints with v1. Seek explicit schema review for unrepresentable concepts. |
| `pillars.json` | Defer | Map approved pillar identities and slugs. Confirm any ordering or hierarchy separately. |
| `relationships.json` | Defer | Preserve edge IDs, direction, type and both endpoints. Resolve missing references before accepting the graph. |
| `synapses.json` | Defer | Confirm which records represent standalone synapses and which represent relationships. Keep their identities distinct. |
| `systems.json` | Defer | Confirm system boundaries, names and membership semantics with the author. |
| `tags.json` | Defer | Preserve distinct IDs, spelling and aliases. Require review before merging similar labels. |
| `terms.json` | Defer | Retain definitions, citations, slugs and prior links. Route Markdown bodies through the content package. |
| Domain model files | Defer | No legacy model filenames supplied or identified. Compare each recovered field against schema-inferred types before replacing code. |
| Slug helpers | Defer | Test original URLs, punctuation, Unicode and collisions. Keep a reviewed redirect mapping for changed public paths. |
| Query helpers | Defer | Compare results, ordering, limits, visibility and missing-item behavior with the private query API. |

Several apparent matches have other owners.

- [872f8a8](https://github.com/egohygiene/egohygiene.io/commit/872f8a866ed7b23451d2ff1f92bde6546630268f)
  introduced an empty `apps/egohygiene.io/src/features/knowledge/index.ts` and
  seven empty files under `packages/schemas/schemas/`. They were
  `manifest.schema.json`, `pillar.schema.json`, `relationship.schema.json`,
  `synapse.schema.json`, `system.schema.json`, `tag.schema.json` and
  `term.schema.json`. [fd7a17c](https://github.com/egohygiene/egohygiene.io/commit/fd7a17c7837c18cc0d783346818384bb872305ba)
  supplied permissive object schemas and a generic ASCII-oriented
  `createSlug` in `packages/utilities/src/index.ts`. None establishes legacy
  identities or validates a complete knowledge graph.
- [36c136d](https://github.com/egohygiene/egohygiene.io/commit/36c136df125c3bb62989b331333d82fa1f229897)
  added provisional architecture documents `ONTOLOGY.md`, `PILLARS.md`
  and `SYSTEM.md`. The four landing-page labels in
  `apps/egohygiene.io/src/pages/HomePage.tsx` also serve a different purpose.
  [dae9ba8](https://github.com/egohygiene/egohygiene.io/commit/dae9ba8b0318b1975ca8969072821ebdf93d7e9d)
  changed a label key and added `apps/egohygiene.io/src/i18n/locales/en/landing.json`.
  Keep the existing presentation. Avoid deriving canonical slugs from copy.
- [1197eef](https://github.com/egohygiene/egohygiene.io/commit/1197eefbc79b72b5f0cfb46cc55f0e1d23068114)
  introduced [runtime validation](../../packages/schemas/src/knowledge.ts),
  [generated JSON Schema](../../packages/schemas/schemas/knowledge.schema.json),
  [queries](../../packages/knowledge/src/index.ts) and an empty authored
  website index. The [fixtures](../../tests/tooling/knowledge-boundary.test.mjs)
  exercise that contract with synthetic data.

## Migration and rollback

1. Record the owner-approved source revision, rights, hashes and per-file
   decisions in the [migration ledger](../migration/legacy-source-ledger.md).
   Keep the originals and record-level mapping in authorized private storage.
   Require a reviewer for ambiguous mappings and unsupported meanings.
2. Validate the complete input before filtering, including drafts. Use
   `egohygiene.knowledge/v1` with a separate semantic `datasetVersion`.
   Check node IDs, unique kind/slug pairs, edge IDs and endpoints. Reject
   membership cycles. Preserve valid non-hierarchical cycles. If the model
   loses meaning, stop and version the schema and migration together.
3. Supply only approved public records and public-safe source references
   to the website. Compare `list`, `getById`, `getBySlug`, incident
   `relationships` and bounded outgoing `traverse` with the reviewed mapping.
   Verify deterministic ordering, redirects and exclusion of hidden names,
   edges and counts in rendered pages and build artifacts.
4. Run `node --test tests/tooling/knowledge-boundary.test.mjs`, the website
   checks and an independent consumer before switching datasets. Retain the
   prior approved data, schema and route versions together for rollback.
   Respect withdrawals even during rollback. Keep distribution and package
   release under [#18](https://github.com/egohygiene/egohygiene.io/issues/18).
