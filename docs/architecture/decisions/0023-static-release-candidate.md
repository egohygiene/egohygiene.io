# ADR 0023 — Prepare reproducible static website candidates

Proposed 2026-12-29 for #17, #16 and #52 in
[PR #195](https://github.com/egohygiene/egohygiene.io/pull/195).

## Context

At `af0e429`, the release workflow used Node 24.18 while the website
required 24.21. Its checker verified private packages but did not compare
artifacts. The root, application and workspace versions disagreed. An
unrelated experimental dependency could also affect the default install.

## Decision

Use the website manifest as the version authority for this private pilot.
Keep release planning, a GitHub release and deploying a website independently
authorized. The [local candidate](../../contributing/releases.md) builds the
normal site twice from a clean revision. Compare every regular file by path,
size and SHA-256. Record the runtime, lockfile digest and unreleased changes.
Refuse publication. A matching digest proves repeatability for the inputs
under review. It conveys no license, security, hosting or product approval.

Keep one full workspace for integrated CI. Offer [isolated profiles](../../development/workspace-profiles.md)
for local verification and experimentation. A filtered install alone still
linked 3,735 packages in the trial. Projecting the importers reduced this
to 60 for the site while preserving resolved packages, snapshots and
integrity checks. Do not publish a lab artifact.

A separate release manager would introduce a second version authority.
The old Changesets command and semantic-release extension did not provide
a working candidate comparison. Use the existing organization declaration
and pinned Relay planner instead. See [release sources](../../ecosystem/REPOSITORY_RELEASE.md).

## Consequences and rollback

The comparison requires two builds and exclusive access to each build
target. [Build isolation](../../development/site-build-52.md) prevents
competing repository builds from erasing output. Keep the size checks,
dependency review and device evidence separate. Revisit version coupling
before independently releasing a package under #18. Revalidate importer
selection after changes to the workspace layout or lockfile format.

If the profiles diverge, use the full frozen installation and investigate
the file differences. If release preparation fails, retain the earlier
receipt and stop before tagging. The pilot changes no live host state.
Reverting the release scripts and declaration requires rechecking the
toolchain and version authority before a future release attempt.
