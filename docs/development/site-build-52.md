# Public build isolation and measured costs · 2026-12-29

## Reproduction and controls

On website `dfb0923` with Node 24.21.0 and pnpm 11.28.5 on Linux, two
overlapping `node scripts/build-public-site.mts` processes wrote the same
directory. One succeeded. The other collided at `mindgarden/index.html`,
exited 1 and deleted the winner's output in failure cleanup. This reproduces
a current defect. The writer of the [October client-shell replacement](reviews/local-profiles-52/output-investigation.json)
is still unknown.

The builder now acquires an exclusive directory for the selected artifact,
clears stale output, renders under that directory and renames the completed
tree into place before releasing ownership. A second writer exits before
touching the output. The normal and isolated preview targets remain separate.
The qualifier no longer clears website artifacts outside ownership. The
existing per-step file and receipt checks still detect subsequent mutations.

If a builder crashes, confirm that no build of that target is running. Inspect
and remove only its abandoned `apps/egohygiene.io/.tmp/site-build-dist` or
`apps/egohygiene.io/.tmp/site-build-dist-preview` directory. These paths are
ignored by Git. Run a fresh build. Use the repository build command and keep
qualification runs in separate checkouts. Other writers, including direct
Vite invocations and manual file operations, do not honor this convention.

The paired process check now rejects one process for an occupied target while
the other retains the 45-page output. Six public rendering build cases and
25 smoke and qualifier cases passed, including failed renders, collisions,
refused writers, stale receipts and tampering.

## Costs

The candidate compacts generated head markup and the JSON receipt, shortens
the inline theme bootstrap and reuses the validated public inventory during
static rendering. A 45-page build plus 404 now requires 90 explicit route
matches instead of 2,115. Each published route still checks the actual
router match at inventory and rendering time. Individual page tests report
the failing pathname and retain all assertions. A combined test for all
45 pages previously exceeded the default five seconds under concurrent load.

Compare `node scripts/build-public-site.mts --costReport` on the baseline
and this isolated #52 change. Each run exited 1 on the eight active limits.
Sizes use raw bytes and per-file level-9 gzip bytes.

| Scope | Baseline raw / gzip | Candidate raw / gzip |
| --- | ---: | ---: |
| JavaScript | 666,353 / 181,813 | 666,353 / 181,813 |
| CSS | 118,382 / 22,194 | 118,382 / 22,194 |
| Documents | 634,560 / 165,643 | 609,455 / 158,481 |
| Total | 1,910,522 / 855,447 | 1,885,417 / 848,285 |
| Home HTML | 11,305 / 3,447 | 10,825 / 3,296 |
| Store HTML | 10,648 / 3,251 | 10,168 / 3,098 |
| Catalog HTML | 42,233 / 6,284 | 41,753 / 6,130 |

All 66 renderer and hydration cases passed. The normal and instrumented
build inventories match across all 65 files by SHA-256.
The 45 document bodies, route metadata, sitemap and llms.txt match the
baseline. Theme bootstrap tests passed all 32 cases. Chromium loaded the
home, store and dashboard paths from both builds with network access confined
to local artifacts. The dashboard title changed after hydration from
“Intelligence Dashboard” to “Dashboard” on both builds.

The aggregate savings are 25,105 raw and 7,162 gzip bytes. These totals do
not measure page transfer. A separate trial deferred 144 KB of Intelligence
JavaScript from the initial shop bundle but increased aggregate compressed
JavaScript by 2,282 bytes and changed CSS grouping. That experiment is excluded.
The current catalog document alone exceeds the aggregate 20,000-byte raw
document allowance. Keep the original ceilings in force pending #115 review.
