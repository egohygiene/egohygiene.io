# Mind Garden · Local federation rehearsal

This is the private review stage of
[website #7](https://github.com/egohygiene/egohygiene.io/issues/7).
The [fixture](../../experiments/garden/samples.mts) contains two fictional
gardens and four illustrative notes. All destination links use reserved
`.example.test` names. They demonstrate canonical source routing without
asserting that a public page exists. No deployment or production route
is configured. No real garden, private overlay or local vault is read.

## Run it locally

Use the pinned repository toolchain from the workspace root.

```sh
node scripts/review-garden.mts serve full
```

Open `http://127.0.0.1:4338/garden`. Search for “observation”, narrow by
repository or domain and expand the attribution for a note. The source
heading links to the member's canonical note. “Supports” follows a typed
edge. “Shared topic” links across gardens by an exact public topic match,
without inventing a source-authored edge. Queries stay in the page. Clear
filters to restore the selection and keyboard focus. The static page retains
the complete selected list, source links and native disclosures without
JavaScript.

Stop the server and substitute `partial` to simulate a missing member or
`empty` for a new organization. For a static inspection, choose a fresh
output directory outside any deployment. The command refuses an existing
destination. These commands produce the same four files as the local server.

```sh
node scripts/review-garden.mts build full ../garden-inspection
node --test tests/tooling/garden-review.test.mjs
pnpm exec tsc --project experiments/garden/tsconfig.json
pnpm exec playwright test --config experiments/garden/playwright.config.ts
```

The [runner](../../scripts/review-garden.mts) serves only the HTML at
`/garden` and `/garden/`, its two local assets and `/garden/catalog.json`
(including the explicit index filename). The catalog uses the website's
`egohygiene.garden-preview/v1` schema, marks the records synthetic and
treats links as untrusted evidence. The HTML advertises this catalog and
disallows indexing. The server adds a noindex header to every success.
The static files alone do not supply HTTP headers or host redirects.

## Public intake boundary

The reviewed model comes from Mindgarden
[`14eac6084a`](https://github.com/egohygiene/mindgarden/blob/14eac6084a5ad6d7a99a67dee236ce73a8e89d19/docs/federation.md).
Its [bundle verifier](https://github.com/egohygiene/mindgarden/blob/14eac6084a5ad6d7a99a67dee236ce73a8e89d19/src/mindgarden/domain/federation.py)
and [golden files](https://github.com/egohygiene/mindgarden/tree/14eac6084a5ad6d7a99a67dee236ce73a8e89d19/tests/fixtures/federation/expected)
inform the scope, version identifiers, artifact checksums, agent text and
route rules. See the [upstream MIT notice](../../experiments/garden/MINDGARDEN-LICENSE.txt).

- Only the exact selected synthetic `mindgarden.federation-descriptor/v1`
  records with matching public index, graph and agent text are accepted.
  [Independent review pins](../../experiments/garden/catalog.mts) bind
  descriptor revisions to the canonical JSON representation without the
  revision. The descriptor binds sizes and SHA-256 digests of all three
  artifacts. Freshness means matching the selected revision. A checksum
  provides neither authorship nor approval.
- The experiment deliberately accepts a narrower input set than the
  upstream publisher. It does not load arbitrary bundles or act as a
  general schema validator. Any changed fields, unknown members, stale
  revisions, incompatible versions, unapproved scopes and private additions
  fail closed. Duplicate identities and canonical homes quarantine all
  conflicts. Verified unrelated members remain usable. Diagnostics expose
  only an aggregate state without rejected identifiers, titles or counts.
- The projector emits reviewed note metadata, citation references and
  canonical links. It discards bodies, raw evidence, scope internals,
  unselected relationships and private state. Neither application code nor
  deployment tooling imports these examples. Keep the entire fixture out
  of production assets, discovery, feeds and sitemaps.

Node checks cover deterministic output, duplicate handling, incompatible
and missing inputs, private canaries, tampering and a non-overwriting build.
The Chromium, Firefox and WebKit checks cover keyboard search, link targets,
focus recovery, the no-script fallback, 320-pixel reflow with enlarged text,
the alternate JSON endpoint and local-only requests. These checks do not
establish full WCAG 2.2 AA conformance.

## Before publication

Require reviewed member selections, authenticated source revisions, actual
canonical route checks and publisher receipts. Use the upstream verifier
and owner marker for real exports. Replace only the fixture intake after
negative and parity tests on approved data. Keep member knowledge and
publication authority at source. Verify real claim qualifications, graph
types, updated dates, domain and project navigation with the owners.
Coordinate the released Mindgarden pin and mount with
[Mindgarden #213](https://github.com/egohygiene/mindgarden/issues/213) and
[Relay #40](https://github.com/egohygiene/relay/issues/40).

Integrate the selected records into the existing website route and its
[publication register](publication-status-184.md) before advertising
canonical, social, sitemap, structured or agent metadata. Check host paths,
404s, refresh behavior, native assistive technology, zoom, mobile devices
and promotion/rollback before public use. Removing this rehearsal requires
no changes to canonical repositories or production hosting.
