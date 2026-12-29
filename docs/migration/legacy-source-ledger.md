# Legacy source ledger

Use this ledger for website migrations under [#24](https://github.com/egohygiene/egohygiene.io/issues/24).
Keep a row for each input, including rejected files. Use a stable public revision or a
non-sensitive reference to private review. Never add private source paths, keys or
masters. A missing license or an unverified right to redistribute stops adoption.

## Batch template

Copy this section and the column headings for each intake.

- Record the source revision, owner, original terms and notices. Review fonts and
  artwork separately from software. Keep generated output with its generator.
- Specify the consumer, needed behavior, new interface, dependencies and runtime.
  Classify each file as package, app-local, migration-only, defer or retire.
- Record every transformation, regression test, remaining difference, evidence,
  migration status and recovery path. Mark removal separately from adoption.
- Run `pnpm check`, relevant compiler profiles and behavior tests. The package
  source check rejects literal imports of apps and Node builtins, Node ambient
  globals and framework imports in portable code. It complements compiler checks.
  Review computed imports, CSS, aliases and plugin behavior separately.
- Keep React UI in presentation packages. Keep routing and Vite declarations
  app-local. Rely on Vite's asset types and remove obsolete framework shims after
  checking consumers. Keep server, database and secret-bearing code outside
  browser graphs. Test public emission with fictional records.
- Promote only a documented, tested interface with a real second consumer.
  For a publishable package prove the built tarball in a clean consumer, review
  the notices and follow [#18](https://github.com/egohygiene/egohygiene.io/issues/18).
  Retire an input only after verifying replacements, remaining imports and rollback.

| Source | Rights and dependencies | Decision and destination | Verification and deletion status |
| --- | --- | --- | --- |

## 2026-12-29 · Preview price display

The [preserved Store](store-retirement/README.md) at
`a78e48a265edc759ec09a026d6b418e0035627c3` supplies the original files.
Retain [Ego Hygiene's MIT notice](store-retirement/LICENSE-MIT.txt).
Paths start at `apps/storefront/src/`. This batch targets the isolated
[Fourthwall preview](../../apps/egohygiene.io/src/features/fourthwall-preview/).
The existing website offer remains authoritative. No dependency on the retired
app or its commerce types is needed.

| Source | Rights and dependencies | Decision and destination | Verification and deletion status |
| --- | --- | --- | --- |
| lib/money.ts | MIT, commerce types and Intl | App-local. Adapt value to amount and use the existing preview variant. Extract the locale-aware formatter and minimum into preview-money.ts. | FourthwallPreviewPage consumes both. Preserve original in bundle. |
| lib/money.test.ts | MIT, Vitest | Migration-only. Retain the USD example in preview-money.test.ts and extend with locale, tie, empty, mixed, negative and non-finite cases. | Unit suite passes. Preserve original. |
| vite-env.d.ts | MIT, Vite | Retire legacy declarations from consideration. The site already has vite/client and separate virtual modules. Do not import provider token declarations. | No new global declaration or consumer. Preserve original. |

Compared both functions with the restored implementation across USD, EUR and JPY
using empty, singleton, zero, tied and descending lists. All 48 valid comparisons
matched after normalizing the empty result. The preview omits an ambiguous minimum
and rejects invalid amounts. The original hard-coded US locale now follows the
viewer. No cart, real checkout, pricing authority or package publication changed.
Revert this batch to restore the inline preview implementation. Retain the bundle
for historical comparison regardless of rollback.
