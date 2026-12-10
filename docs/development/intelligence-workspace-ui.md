# Organization Intelligence workspace UI

[Issue #177](https://github.com/egohygiene/egohygiene.io/issues/177) upgrades the
existing published dashboard presentation. Final functional source
`f774f0e4f9ed4c611b042a5e35c5342db6d5e83e` is based on website main
`69f22441b585c554dd6482f619fb3f67e540d974`.

## Resulting interface

The export has a persistent desktop sidebar, a compact header with repository
search and appearance selection, and a decorative mountain overview. Five tabs
separate At a glance, Repositories, Relationship map, Explore views, and Coverage
& sources. Summary cards lead with actual directory, observed-repository, view
and graph counts. The existing graph and detailed views retain their data and
routes. Endpoint provenance remains available in native disclosures.

Tabs preserve query state and existing repository/fragment return destinations.
The mobile sidebar uses a native Browse views disclosure. Keyboard tab navigation,
light/dark/system appearance and progressive no-JavaScript content remain part of
the interface. The server renders all overview sections before client tab
selection; no evidence is removed by the tab presentation.

The website continues to use its existing React/Vite/TypeScript stack and
`@egohygiene/ui` Card/theme packages. Holon's repository-intelligence package is
an alpha source package without a published package or release at inspection;
adopting a new library is separate work. The existing organization identity asset
is reused. The mountain artwork is decorative and does not encode a forecast.

## Source qualification

Initial functional source
`189a9c9edb4854a2b7b78027be0c6453b0d7557f` produced a local sealed export with 53 files and
39 routes, manifest SHA256
`3ff01ca8183696368c6184a7908874a1af655f3cf86165ef12d5347d439ab21f`.
Targeted Biome checks and the existing export builder passed. Initial desktop
1536px and mobile 390px Chromium captures show one selected overview panel after
hydration, without horizontal body overflow, page errors or failed requests.
Initial scoped review also passes all five tabs, keyboard/history, search, deep
repository evidence and all-tab layouts at 1536/1280/390/320px. It identified
Work/Compare sidebar destinations using aliases; final functional source
`f774f0e4f9ed4c611b042a5e35c5342db6d5e83e` corrects canonical links, the Work CTA, and
router support for already-declared aliases. Final export/browser qualification
and native intake compatibility remain pending. Failed harness assumptions
about custom domains, graph labels and immediate storage are separate from
those product fixes.

The exact retained-model selection remains
[`canonical-main-enriched-2026-12-09.json`](../../contracts/organization-intelligence/export/selections/canonical-main-enriched-2026-12-09.json),
SHA256 `7cce7a64d81370789835c1e1ab5a8020a03dad445eb5f09c63284e294b26be18`.
Its evaluation clock remains `2026-12-09T11:38:30Z`; Core remains
`2026-12-09T11:16:04Z`, and Audit/Sanity remain `2026-12-08T14:05:24Z`.
The new renderer does not refresh evidence. Three observed repositories, six
unavailable contexts and 30 directory entries retain their distinct meanings;
partial evidence does not establish health, progress or completion.

## Publication handoff

Website main and issue state were freshly checked at `2026-12-10T02:58:47Z`:
main remains `69f22441b585c554dd6482f619fb3f67e540d974`, issue #177 is open,
and no UI pull request has been created. The local build is source evidence,
not a hosted producer or deployment receipt.

Root completes the browser review, integrates the website source and uses the
existing retained-model export and organization review workflows. The organization
then selects the actual reviewed artifact and renderer revision through the
existing Pages prepare/publish workflow, preserving the complete prior-site
recovery point. The previously observed publication `6c2fef9c…` remains the
predecessor until an actual successor is qualified at
[Organization Intelligence](https://egohygiene.github.io/.github/intelligence/).
No new collector, source packet, schema, publisher or model clock is introduced.
Broad CI, device/AT/performance acceptance and the parent issues remain separate.
