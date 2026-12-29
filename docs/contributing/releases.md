# Reviewing a website candidate

The [profile](../ecosystem/REPOSITORY_RELEASE.md) covers one static website.
`apps/egohygiene.io/package.json` owns the version. The private root and all
workspace manifests mirror it for this pilot. Version 0.1.0 reflects the
existing app version and remains unreleased. Build identity is the reviewed
Git revision plus a digest of the sorted file inventory. A host revision or
URL comes separately from #89. No public version badge is inferred.

Before 1.0, call out incompatible URL or catalog changes in the changelog
and review a minor bump with migration instructions. Use patch versions
for compatible fixes. Maintain a single Unreleased section with distinct
website and tooling entries. The old Changesets and semantic-release commands
are retired. Package publication has its own review under #18.

## Local review

Start with a clean checkout, including any new tracked release files.
Use Node 24.21.0 and pnpm 11.28.5 from the repository pins. Run one build
at a time. Set RELEASE_VERSION to require an exact match, including the v.

```sh
pnpm install --frozen-lockfile --ignore-scripts
export RELEASE_VERSION=v0.1.0
task release:plan
task release:prepare
task release:verify
```

The equivalent pnpm scripts have the same names. Plan reviews version
agreement, privacy, pending changes and rollback. Prepare builds the normal
site and records a review handoff in `.cache/release/<commit>.json`, outside
the public build. Verify independently rebuilds, then compares the receipt
including each file name, size and SHA-256. Both require a clean checkout.
A mismatch fails and retains the prior receipt. Review the differences before
starting over in a clean worktree. Size, accessibility and CI gates still apply.

## Manual boundaries

The manual release workflow is read-only. Relay planning uses the
[immutable static-site profile](https://github.com/egohygiene/relay/blob/51a1ab099d8d0432cd95a74b685c370667a3415b/release-profiles.json).
Review its source SHA and evidence digest independently. A local comparison
does not provide a hosted signature, SBOM, provenance or default-branch proof.

`task release:publish` deliberately exits with an error. Future publication
requires a separate reviewed change promoting the notes to a dated
`## [X.Y.Z] - YYYY-MM-DD` section and preserving Unreleased, approval of
the immutable tag, current main verification and a complete Relay bundle
with index.html, site.json, provenance.json, sbom.spdx.json and signature.json.
Record GitHub Release and hosting outcomes independently. No command above
publishes, deploys, activates purchasing or changes tags.
