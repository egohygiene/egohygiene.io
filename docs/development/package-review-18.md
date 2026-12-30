# Private package review · #18

All twelve [workspace packages](../../packages) remain private. The only
tarball candidate in this review is **@egohygiene/design-tokens**. It has a
small API, no runtime dependencies and an existing stylesheet consumer in
[themes](../../packages/themes/src/styles/base.css). The [website release
profile](../ecosystem/REPOSITORY_RELEASE.md) still covers one static site.

## Decisions proposed for review

All names below use the `@egohygiene/` scope. Internal packages stay in this
workspace. Deferred packages need the named evidence before a separate trial.

| Package | Disposition | Reason or next check |
| --- | --- | --- |
| api-client | Internal | Fetch, timeout and error behavior serves the current app. Identify a second consumer before promising a transport contract. |
| config | Internal | Tied to the site's browser environment and its allowed settings. |
| content | Internal | The Markdown and blog projections depend on private schemas and utilities. Review their input and sanitization contracts together. |
| design-tokens | Private trial | Check generated values, styles, ESM and declaration parity below. |
| i18n | Defer | Separate pure translation and formatting from the React provider and test server locale behavior. |
| icons | Defer | Review SVG provenance, decorative defaults, labels and supported React peers. |
| knowledge | Internal | Visibility filtering and traversal depend on private knowledge schemas. |
| schemas | Internal | Store, blog and knowledge contracts evolve with their source owners. Require independent migration commitments before extraction. |
| themes | Defer | Rehearse CSS ordering, token versions, SSR, storage failure and provider hydration with released dependencies. |
| ui | Defer | Requires compatible icons, themes, utilities and React peers. Repeat standalone component and accessibility checks against tarballs. |
| utilities | Defer | Define which helpers are stable, especially slug behavior and migration for existing URLs. |
| visualizations | Defer | Orbit already has a [standalone style check](../../tests/component-styles/build-consumer.mjs). Test the packaged theme chain, motion and accessible fallbacks next. |

## Run the rehearsal

Use the frozen workspace installation and repository Node and pnpm pins.
The last command also requires a locally installed Playwright Chromium.

```sh
node scripts/checks/check-package-exports.ts
node --test tests/tooling/review-packages.test.mjs
node scripts/review-packages.mjs
node scripts/review-packages.mjs --browser
```

The [review command](../../scripts/review-packages.mjs) checks the package
inventory and private flags, then regenerates the seven token groups in an
external temporary directory. It rejects drift from committed CSS or
TypeScript. Only the staged copy gets a Node-compatible `.js` re-export,
compiled ESM, declarations, a restricted export map and CSS side-effect
metadata. The trial manifest has `private: true` and `license: UNLICENSED`.
No workspace manifest, lockfile or workspace build directory changes.

The [React consumer](../../tests/package-review/main.tsx) installs the
actual tarball offline with npm lifecycle scripts disabled. The command
first packs temporary copies of the frozen React runtime, declarations and
their dependencies. Installing all seven packages from tarballs avoids
npm 11.19.0 resolving development dependencies of local directories offline.
The fixture rejects links to workspace modules and checks installed versions
against the frozen inputs. TypeScript and Vite run as
build tools outside the fixture. Chromium intercepts requests and serves
only the generated fixture files. The temporary tree is discarded on exit.
The JSON report on stdout includes installed versions, manifest hashes and
the candidate tarball hash.

## Candidate contract and evidence

| Entry | Consumer contract |
| --- | --- |
| `@egohygiene/design-tokens` | Named `tokens` value for ESM server or browser code, with readonly literal types. No DOM, React peer, third-party runtime or automatic style injection. |
| `@egohygiene/design-tokens/generated` | Same value plus the TypeScript `Tokens` type. Internal file paths stay inaccessible. |
| `@egohygiene/design-tokens/styles.css` | Explicit browser stylesheet import sets `--eh-*` custom properties on `:root`. Only the CSS entry has side effects. |

On 2026-12-30 UTC, using [source b9c3fde](https://github.com/egohygiene/egohygiene.io/commit/b9c3fdeccbdf1240025d774545191f63f3a2e238),
two runs produced matching receipts for `0.1.0-review.0`. The seven-file,
1,866-byte tarball had SHA-256
`9f689215453a37ea58818fab00655a49e7ddddc6f7667dc64b3dc9b86aee05dc`.
Node 24.21.0, npm 11.9.0, TypeScript 5.9.3, Vite 8.2.0 and React 19.2.8
passed the local fixture. The unused entry excluded the token payload.
The React entry retained all 49 CSS properties and Chromium 151.0.7922.34
computed `rgb(123, 44, 191)` for the accent matching JavaScript `#7b2cbf`.
Repeating the Chromium check with npm 11.19.0 produced the same candidate
hash, CSS property count and computed color. Compatibility outside this
matrix remains unverified.

## Before any release

Keep [#18](https://github.com/egohygiene/egohygiene.io/issues/18) open.
Verify scope control, name availability and [#59 licensing and provenance](../legal/licensing-59.md).
Review the proposed API and package dispositions, integrate the build in
the owning package and repeat the fixture against that artifact. Require
publint, organization quality and supply-chain checks and a reviewed changelog.
Keep PRs read-only. A separately authorized protected release must verify
the exact checksum and produce provenance using short-lived trusted publishing.

Propose independent SemVer for tokens after approval. Before 1.0, use a
minor bump for incompatible changes and a patch for compatible fixes.
Document replacements and retain deprecated names through the migration
window. Holon should pin an exact released version with lockfile integrity,
test the same public entries and restore the last verified pin and lock on
regression. Preserve prior artifacts and issue a corrected successor.
No scope, license, registry access or Holon adoption was established here.
