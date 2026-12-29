# Ego Hygiene website

**Start here for the public website and shared shop.** The landing page at
`/`, Ego Hygiene merchandise at `/store`, the Incompris collection at
`/store/incompris` and artist pages such as `/store/incompris/artists/play`
share one application and catalog. Use the [roadmap](https://github.com/egohygiene/egohygiene.io/issues/84)
for new work and the [launch issue](https://github.com/egohygiene/egohygiene.io/issues/31)
for the first real product. [Public garden work](https://github.com/egohygiene/egohygiene.io/issues/7)
also belongs here. Mindgarden supplies the tools for reviewed content.

## Workspace

- `apps/egohygiene.io` — public website and `/store`
- `apps/docs` — repository documentation
- `apps/playground` — themes, tokens, and shared UI
- `packages/*` — shared app building blocks

## Agent and session context

Start a fresh session with [AGENTS.md](AGENTS.md) and the
[current handoff](docs/context/current-state.md), then refresh its linked GitHub
issue/PR status. The [context map](docs/context/README.md) connects implementation
decisions, provenance and verification receipts to the existing [META](META.md)
architecture graph.

[ADR 0007](docs/architecture/decisions/0007-canonical-storefront-owner.md)
records the accepted single build. The earlier standalone store is retained
as a [recoverable reference](docs/migration/store-retirement/README.md).
[Find the website owner for an old issue](docs/migration/store-retirement/backlog.md).
Keep artwork masters, proofs and private creative records with their producers.
Use only approved public data here.

## Local website

For the store and local Fourthwall tryout, install [Task v3](https://taskfile.dev/docs/installation) and activate Node **24.21.0**, then run:

```sh
task preview:store
```

The task selects pinned pnpm, installs locked dependencies, validates the catalog, builds an isolated preview, and opens **http://127.0.0.1:4173/store**. Use **Try the Fourthwall demo** to select a fictional product variant and preview the handoff. Stop with Ctrl+C. No Fourthwall account is needed for the mock experience.

See [local preview setup](docs/store/local-preview.md) for prerequisites, live editing, and troubleshooting, or [Fourthwall connection setup](docs/store/fourthwall-local-setup.md) for the optional read-only account check.

### Other workspace commands

Use **Node 24.21.x** and **pnpm 11.28.5** (also declared in `.tool-versions` and `package.json`). Activate the pinned pnpm version with Corepack or your preferred version manager.

```sh
corepack enable
pnpm install --frozen-lockfile --ignore-scripts
pnpm dev
```

`pnpm dev`, `pnpm build`, and `pnpm preview` target the public website. The docs and playground remain available through `pnpm --filter @egohygiene/docs dev` and `pnpm --filter @egohygiene/playground dev`.

```sh
pnpm typecheck
pnpm test
pnpm check
pnpm build
pnpm preview --host 127.0.0.1
```

`typecheck` covers the public app and catalog contracts. `test` runs catalog/provider contracts and workspace unit tests. `check` validates workspace manifests, exports, locales, and package dependency cycles. See the [foundation record](docs/store/foundation.md) for verification and deferred wider gates.

## Generated files and scaffolds

`pnpm storybook:build` writes fresh output to `.cache/storybook`. App/package
`dist` directories and local test diagnostics are ignored. Build these artifacts
from source; a checked-in historical report is never current passing verification.

The [source hygiene inventory](docs/development/source-hygiene-56.md) distinguishes
reproducible output, intentional fixtures and unfinished scaffolds. Keep generated
design-token exports with their source JSON, the MSW integration asset and reviewed
evidence. Reserved ADRs and incomplete governance files retain explicit owners.
See that inventory for fresh-checkout commands and recovery from Git history.

## Store v1

Start with the [roadmap](https://github.com/egohygiene/egohygiene.io/issues/31), [architecture](docs/architecture/store-v1.md), and [migration ledger](docs/migration/store-v1-consolidation.md). `/store` now browses connected designs, products, and collections with search, filters, themes, and responsive detail pages. See the [visual direction](docs/store/visual-direction.md) and [test plan](docs/store/test-plan.md).

For the next session, follow [preview one real design](docs/store/next-design-session.md). The [catalog authoring guide](docs/store/catalog-authoring.md) explains automatic discovery, versioned schemas, fictional fixtures, and adding a draft without touching UI code:

```sh
pnpm catalog:add-design --slug "my-new-design" --title "My New Design"
pnpm catalog:validate
pnpm catalog:test
```

[Provider notes](docs/store/providers.md) distinguish fulfillment, payments, and banking. Every provider placeholder is disabled. The catalog currently contains preview/unavailable products, with no purchase destination. Keep original artwork, credentials, and private business records out of this public repository.

## Deployment and remaining work

Use [#29](https://github.com/egohygiene/egohygiene.io/issues/29) for local
validation and CI. [#89](https://github.com/egohygiene/egohygiene.io/issues/89)
owns host choice, DNS, HTTPS, deep links and rollback. The [local rehearsal](docs/development/host-rehearsal.md)
leaves production hosting open. Keep private package publishing disabled.

## Licensing and provenance

See [current licensing status and scope](LICENSING.md), [third-party notices](THIRD_PARTY_NOTICES.md)
and [contributor requirements](CONTRIBUTING.md#source-and-asset-provenance). The root
software declaration is under review in #59; software, creative assets and imported
archives have distinct terms. A display preview does not approve a garment or sale.
