# Build the site or private lab from a clean commit

Use the pinned Node 24.21 and pnpm 11.28.5 with Git and tar. Start at the
repository root. These profiles use committed HEAD, so save source changes
before comparing output. They never reuse the checkout’s node_modules.

```sh
node scripts/workspace-profile.mjs site
node scripts/workspace-profile.mjs lab --keep
```

The site command stages the app, its workspace dependencies, build scripts and
contracts. It reserves an empty playground directory for the existing module
and asset guard. The lab command stages only the playground and its dependencies.
Each command projects just the needed importers into a fresh temporary directory,
preserves the full lockfile v9 package and snapshot sections byte for byte, then
runs a frozen install with lifecycle scripts disabled, app type checking and
a production build. The site also validates the catalog. Unsupported importer
shapes and missing dependencies stop the run. Keep the normal workspace setup
for development, whole-repository validation and release checks.

The JSON summary reports the commit, unique direct externals, installed package
directories, lock bytes and a digest of sorted output paths and hashes. Use
`--store-dir=/path/to/pnpm/store` for an existing cache. `--offline` also needs
cached advisory and release metadata for the complete graph. First installs may
still check thousands of lock entries. The benefit measured here is a smaller
installed graph. No time guarantee follows from the package counts.

By default the temporary build is removed on exit. With `--keep`, use the
printed temporary directory to inspect output or run the private demo.

```sh
cd apps/playground
node node_modules/vite/bin/vite.js --host 127.0.0.1
```

Stop the server and discard that temporary directory to remove the trial.
Never publish it. The existing UI and orbit visualization provide representative
fixtures under [#25](https://github.com/egohygiene/egohygiene.io/issues/25).

## Reconcile the experimental inventory

Use a full installed website checkout and a local Holon clone containing
[the pinned catalog](https://github.com/egohygiene/holon/blob/77ec2f42468722e38061f1067dc00656399e1223/catalog/frontend-capabilities.v1.json).

```sh
node scripts/capability-inventory.mjs ../holon > /tmp/website-capabilities.json
node --test tests/tooling/workspace-profile.test.mjs tests/tooling/playground-boundary.test.mjs
```

The report keeps Holon’s 189 original requests, categories, service boundaries,
licenses, direct advisory observations and trial references. A digest mismatch
requires review. Its root section lists installed versions and static JS/TS
import sites among tracked sources, excluding test fixtures. CLI usage, CSS
and computed imports can be missed. An empty list never authorizes deletion.
Among these candidates, the existing catalog validates with Zod 4.4.3. The
upstream observed version is a separate decision. No new candidate is adopted.

Run eligible [disposable trials](https://github.com/egohygiene/holon/blob/77ec2f42468722e38061f1067dc00656399e1223/docs/frontend-capabilities.md)
through Holon. Keep browser, server, service and credentialed experiments separate.
Before adopting a dependency, link the exact fixture, owner and removal proof in
[#15](https://github.com/egohygiene/egohygiene.io/issues/15). Require license
and maintenance review, the applicable [Hygiene policy](https://github.com/egohygiene/hygiene/issues/26)
and [Relay evidence](https://github.com/egohygiene/relay/issues/44), transitive
advisories, bundle impact, accessibility, privacy, CSP and fallback checks.
Unmeasured costs and unknown risk remain open. Reusable changes go through Holon.

## Rehearsal on Linux x64

At `b7353aa`, the full workspace declared 398 unique external package names
across all manifests. Root declared 394 dependencies including two workspace links. It installed 3,740 virtual-store
package directories. A clean `--filter @egohygiene/egohygiene.io...` install
still linked 3,735. Counts reflect this platform and include distinct peer
cohorts. The checked-in lockfile stayed at 1,746,066 bytes.

| Isolated build | Direct externals | Package directories | Temporary lock bytes |
| --- | ---: | ---: | ---: |
| Website | 11 | 60 | 1,691,394 |
| Private lab | 7 | 49 | 1,690,166 |

The lab produced 11 files. Its local Chromium smoke rendered buttons, token
samples and the SVG visualization with no page errors or external requests.
Both profile projection tests and the four playground boundary tests passed.
The inventory reported 189 candidates, including 12 Holon trials, 103 blocked
and 74 deferred at the pinned revision. None of these trials was promoted.

Both app type checks passed. Catalog validation counted 10 entries. With the
lab source and its visualizations workspace absent, the site rendered 45 pages.
All 65 emitted files matched the full workspace build byte for byte. The
site profile reported output SHA-256
`923ce07606049828fbd5c0265f38b4fc8143baf7892b41b0564e8e10913438ad`.
This proves exclusion for the measured build. The separate size limits in
[#52](https://github.com/egohygiene/egohygiene.io/issues/52) still apply.

## Reproduce the #15 category review

Run `node scripts/capability-inventory.mjs --plan /path/to/holon` from the
site checkout with the pinned Holon commit available locally. The command
checks the digest of all 189 names, prints exact disposable trial manifests,
and neither installs packages nor modifies either checkout. Review one
category at a time using the [trial procedure and results](lab-trials-15.md).
The manual **Review isolated frontend lab** workflow verifies that plan and
runs the frozen lab profile without a website build or deployment. It does
not execute arbitrary catalog packages or publish artifacts.

Each profile's final JSON line reports the directory count in the installed
virtual store and the projected lock length separately from build output.
`bytes` and `gzipBytes` sum the emitted files, each compressed independently
at level 9. `scripts` lists the chunks, including those loaded on demand.
Use a browser trace to attribute bytes to a visit or interaction. A large
optional chunk affects build output even when the user never requests it.
