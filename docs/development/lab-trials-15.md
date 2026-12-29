# Private frontend trials for #15

On 29 December 2026 all 12 category trials passed in disposable installations.
Eleven ran in Chromium. The remaining trial used Node and a loopback WebSocket.
The website manifest and pnpm lockfile hashes were unchanged. No trial went into
the website, no account was used and no lab was published.

## What ran

[Holon's register][catalog] matches the complete [requested inventory][issue].
The 189 names, order, spelling and final newline matched the issue text. The
runner validated the schema and source digest, then checked the fixture paths,
registry URLs, license identifiers, integrity fields and pinned lock digests.
We compared the fixture hashes against the [upstream results][results].
Of 189 entries, 103 remain blocked and 74 deferred. Only the 12 marked for trial
were installed here. See [workspace profiles](workspace-profiles.md) for the
separate website inventory, existing dependencies and production boundary.

Each trial used a standalone npm lockfile and a single dependency. The compiler
had a separate graph. The runner disabled lifecycle scripts and ran a live npm
audit before bundling each isolated example. All twelve audits and the compiler
audit reported zero findings on this date. The installed package versions and
license declarations matched the reviewed pins, and each included a license
file. This check covers those specific graphs. It does not assess the website's
other dependencies, establish legal compatibility or predict future advisories.

## Measured results

All sizes are bytes. **Lock** is the complete standalone lockfile. **Installed**
counts regular files under each example's node_modules. **Probe** includes the
minified fixture and its imports. **Gzip** is the compressed probe. Release
dates come from the 27 December catalog observations.

| Category | Exact package | License | Released | Lock | Installed | Probe | Gzip | Exercise |
| --- | --- | --- | --- | ---: | ---: | ---: | ---: | --- |
| ai-search | `fuse.js@7.5.0` | Apache-2.0 | 2026-07-13 | 706 | 417765 | 26700 | 9646 | Match a misspelled local query |
| animation | `canvas-confetti@1.9.4` | ISC | 2025-10-25 | 679 | 92901 | 10919 | 4377 | Reset a reduced-motion canvas |
| canvas | `konva@10.14.0` | MIT | 2026-12-09 | 1254 | 1959770 | 195924 | 60612 | Draw and read a red pixel |
| content | `prismjs@1.30.0` | MIT | 2025-03-10 | 596 | 2053190 | 20026 | 7576 | Highlight JavaScript tokens |
| diagrams | `uplot@1.6.32` | MIT | 2025-03-14 | 538 | 545867 | 52234 | 23164 | Render and destroy a chart |
| documents | `papaparse@5.7.2` | MIT | 2026-12-14 | 551 | 556109 | 19911 | 7427 | Round-trip a quoted CSV field |
| media | `hls.js@1.7.5` | Apache-2.0 | 2026-12-08 | 546 | 33096878 | 590293 | 184636 | Dispose of an idle player |
| network | `ky@2.3.0` | MIT | 2026-12-09 | 664 | 606281 | 31233 | 11008 | Check GET via synthetic fetch |
| realtime | `ws@8.23.4` | MIT | 2026-12-18 | 854 | 159334 | 51301 | 14773 | Exchange a loopback message |
| state | `nanostores@1.5.5` | MIT | 2026-10-06 | 747 | 55604 | 992 | 594 | Observe and unsubscribe |
| storage | `idb-keyval@6.3.0` | Apache-2.0 | 2026-07-08 | 562 | 56268 | 843 | 443 | Write, read and delete an IndexedDB value |
| validation | `valibot@1.6.0` | MIT | 2026-12-04 | 710 | 1893782 | 2784 | 1162 | Accept valid input and reject invalid input |

The runner verified each package appeared in the esbuild input graph. The
browser allowed only the intercepted synthetic document, blocked service workers
and required reduced motion. No unexpected request occurred. The media fixture
fetched no stream. These probes measure a narrow JavaScript import, build and
runtime exercise. They do not test framework bindings, SSR, TypeScript declarations
or the cost of a production integration.

Linux x86_64 ran Node 24.21.0, npm 11.9.0, Python 3.12.14, Playwright 1.62.0,
Chromium 151.0.7922.173 and esbuild 0.28.2. Despite a different Node patch from
the upstream record, all 12 result rows matched [Holon's recorded rows][results]
exactly, including hashes and byte counts. The full local JSON report had SHA-256
`8183032247e122d5cf56848f1aa4ef70d1967f55040c0bf1cd07b8a1714c32f0`.

## Reproduce or remove one category

Use the [Holon prerequisites][guide] with a clean profile, a checkout containing
the pinned revision, public npm access and the website toolchain above.
The first two Python commands are offline. The last one downloads the pinned
packages and queries public advisories for the isolated graphs.

```sh
revision=77ec2f42468722e38061f1067dc00656399e1223
work=$(mktemp -d)
mkdir "$work/source"
git -C ../holon archive "$revision" catalog/frontend-capabilities.v1.json \
  schemas/frontend-capabilities.v1.schema.json experiments/capabilities \
  | tar -xf - -C "$work/source"
runner="$work/source/experiments/capabilities/lab.py"
python3 "$runner" --index --output "$work/index.json"
python3 "$runner" --output "$work/preview.json"
python3 "$runner" --category storage --run --output "$work/storage.json"
```

Omit `--category storage` and use a fresh output filename to run the complete
set. The runner stops on failure. Record the category, pin and failing check in
[#193][blockers] and run unaffected categories separately. Never relax an audit,
replace a version with one from the website or supply credentials to a fixture.
An independent storage rerun reproduced its full result row. After both runs
the temporary install directories were gone. Discard the scratch export and
reports to remove the remaining local trial files.

## Deferred work

Keep ambiguous identities, lifecycle hooks, binaries, advisories and provider
access under the named [catalog decisions][catalog]. The LiveKit reference
remains blocked on provider and credential review. The loopback test gives no
evidence for managed or self-hosted media. For a selected experience, compare
transport, hosting, costs, room authorization and failure handling separately
from website controls and accessible alternatives. Any adoption still needs
the applicable license, maintenance, privacy, performance, accessibility and
removal checks in the [workspace guide](workspace-profiles.md).

[catalog]: https://github.com/egohygiene/holon/blob/77ec2f42468722e38061f1067dc00656399e1223/catalog/frontend-capabilities.v1.json
[guide]: https://github.com/egohygiene/holon/blob/77ec2f42468722e38061f1067dc00656399e1223/docs/frontend-capabilities.md
[results]: https://github.com/egohygiene/holon/blob/77ec2f42468722e38061f1067dc00656399e1223/experiments/capabilities/results-linux-x64.json
[issue]: https://github.com/egohygiene/egohygiene.io/issues/15
[blockers]: https://github.com/egohygiene/egohygiene.io/issues/193
