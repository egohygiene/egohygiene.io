# Recovering the former standalone store

**Use [the website](../../../README.md) for the landing page and all shop work.**
The accepted [ownership decision](../../architecture/decisions/0007-canonical-storefront-owner.md)
covers the root, /store, Incompris and artist routes in a single build.
[Website #100](https://github.com/egohygiene/egohygiene.io/issues/100) tracks the
read-only archive and any remaining administration. Preserve GitHub’s native
history in place. Do not delete the source.

| Need | Record |
| --- | --- |
| Where to continue an old issue | [All 16 dispositions](backlog.md) and [the website roadmap](https://github.com/egohygiene/egohygiene.io/issues/84) |
| What was requested | [Readable source issues](issues.md) and exact public records in `github-records.json.gz` |
| What code can be reused | [Capability guide](capabilities.md) and [original MIT notice](LICENSE-MIT.txt) |
| Recovery evidence | [Manifest](manifest.json), [verification](verification.json) and [recovery script](verify.py) |

## Snapshot on 29 December 2026

The [October handoff](https://github.com/egohygiene/egohygiene.io/tree/c7b06f5c0b4e9b7f44cdc296312a667f2cd67dea/docs/migration/store-retirement)
remains in website history, including earlier PR refs and descriptions.
Store had advanced 11 main-history commits across 36 files before the final
[documentation handoff](https://github.com/egohygiene/store/pull/38).
The new bundle includes that merge, the ownership correction, dependency
updates and repaired mock-cart assertion. Both hosted Store jobs passed on
the handoff PR and its merge. This evidence covers the reference app only.

| Inventory | Captured |
| --- | --- |
| Source main | `a78e48a265edc759ec09a026d6b418e0035627c3` |
| Source tree | `f1b5432c8373a8a04b096ac912f7015c2d7bcbff` · 116 files |
| Reachable history | 44 commits · 10 branch refs · 22 PR heads · HEAD points to main |
| Public discussion | 16 issues · 22 closed PRs · 12 conversation comments before handoff notices |
| Additional review | Zero formal reviews, inline comments, commit comments, releases or tags |

This snapshot preserves the original issues before their retirement closures.
The updated #11 brief, #20 provider research and December book-printing
comment are included. All REST lists fit in one page of 100. The review count
excludes ordinary PR conversation comments, which appear once. Git and record
checks cover common credential patterns, LFS pointers, submodules and linked
attachments. They cannot prove completeness of rights, privacy or safety.
No contents of private repositories were used to build this archive.

## Offline restore

Run from the website repository root with Python 3 and Git.

```sh
python3 docs/migration/store-retirement/verify.py
```

The verifier checks artifact hashes and record counts, verifies the bundle,
restores a fresh mirror in a temporary directory, runs Git object checks and
compares every ref, the commit count, main tree, file contents and license.
It disables network Git protocols and does not run the app or install packages.

To keep your own restored mirror, choose an empty destination.

```sh
git clone --mirror docs/migration/store-retirement/store-source.bundle ../store-restored.git
git --git-dir=../store-restored.git show main:packages/commerce/src/fourthwall/fourthwall-client.ts
```

Decompress `github-records.json.gz` separately for exact public bodies, comments,
states, dates and PR metadata. The MIT license travels with the archived source.
No source is added to the active site runtime. For rollback, an administrator
can unarchive the repository and reopen a specific issue using the map. A new
shop or independent deployment would require a separate ownership decision.

## GitHub state retained in place

- Pages and Discussions were off. No deployments, environments, releases,
  milestones or downloadable Actions artifacts were listed. Leave logs and
  caches to GitHub’s normal retention. Keep historical runs with the source.
- The wiki feature was enabled. The public wiki URL redirected to the repo
  and its Git remote returned “repository not found”. Treat wiki contents as
  unverified and retain the wiki in place.
- No repository-linked Projects v2 were returned. Issues 9, 11, 12 and 13 each
  reported a project item. The integration could not read their details.
  Preserve their original issue URLs and project relationships.
- Leave repository settings, hooks, keys, app installations and organization
  configuration in place. Administrative details were not fully readable.
  Before archiving, check for dependencies that require writes and redirect
  any active automation to the website. Track unresolved checks in
  [#193](https://github.com/egohygiene/egohygiene.io/issues/193).
  The bundle cannot restore GitHub service state. Never infer that an
  inaccessible service is empty.
