---
schema_version: aether.repository-continuity/v1
repository:
  id: egohygiene/egohygiene.io
  visibility: public
  default_branch: main
  continuity_path: CONTINUITY.md
document:
  status: active
  updated_at: '2026-12-12T23:28:08Z'
  max_bytes: 16384
  max_lines: 240
  stale_reason: null
  superseded_by: null
scope:
  purpose: Integrate the reviewed storefront comparison/private-draft checkpoint with the merged native
    Intelligence source work.
  includes:
  - Preserve the existing public static delivery, reviewed checkout link, demo defaults and explicit
    private connector boundary.
  - Reconcile only the overlapping handoff; retain both source slices and qualify the combined catalog/private-storage
    behavior.
  excludes:
  - Deployment, real commerce/provider activation, trusted private hosting or identity/cross-device
    acceptance.
  - Policy ratification, new publication authority, rewriting historical receipts or clearing deferred
    artifact budgets.
  precedence:
  - user-and-runtime-instructions
  - scoped-repository-instructions
  - live-repository-and-work-tracker-state
  - canonical-repository-sources
  - continuity-checkpoint
  canonical_sources:
  - apps/egohygiene.io/src/features/store/StorePages.tsx
  - apps/egohygiene.io/src/features/merch-studio/draft-contract.ts
  - scripts/private-merch-drafts.mts
  - docs/store/commerce-foundation-61.md
  - https://github.com/egohygiene/egohygiene.io/pull/183
  - https://github.com/egohygiene/egohygiene.io/issues/52
  - https://github.com/egohygiene/egohygiene.io/issues/162
work:
  objective: Integrate the reviewed storefront comparison/private-draft checkpoint with the merged
    native Intelligence source work.
  success_conditions:
  - Storefront and Intelligence changes coexist without losing independent source contracts or acceptance
    holds.
  - Local variant comparison preserves the exact reviewed provider link; private drafts recheck access
    and isolate owners.
  - Record declared-runtime qualification and keep physical/hosted/production acceptance distinct.
  active_issue:
    provider: github
    id: egohygiene/egohygiene.io#162
    url: https://github.com/egohygiene/egohygiene.io/issues/162
  next:
    kind: action
    id: confirm-source-integration-and-reconcile-remaining-acceptance
    description: Confirm source integration, then reconcile162's trusted identity/private-host/cross-device
      work,34's exporter/adoption review and185's physical/hosted acceptance. Keep52's artifact-budget
      repair and the coherent hosted v2 delivery chain separately owned.
    readiness: ready
    references:
    - https://github.com/egohygiene/egohygiene.io/pull/188
    - https://github.com/egohygiene/egohygiene.io/issues/162
    depends_on: []
state:
  base:
    revision: 1aac29874271b678112c0640632a3109ca9ccd46
    ref: refs/heads/main
    verified_at: '2026-12-12T23:17:13Z'
  candidate:
    branch: feat/batch4-store-contracts
    revision: null
    pull_request:
      provider: github
      id: egohygiene/egohygiene.io#188
      url: https://github.com/egohygiene/egohygiene.io/pull/188
    handoff_state: review-reference-recorded
  live:
    status: verified
    observed_at: '2026-12-12T23:17:13Z'
    default_branch_revision: 1aac29874271b678112c0640632a3109ca9ccd46
    issue_state: open
    pull_request_state: open
    notes: PR183 is merged into verified main; PR188 was observed open atc69d9f6. The user authorized
      organization merges on December12. This candidate merges that main into188; its containing revision
      is intentionally null. Issue162 remains open.
  parallel_changes: []
review:
  status: partial
  reviewed_at: '2026-12-12T23:28:08Z'
  reviewed_by: Codex
  evidence:
  - command: Use official SHA256-verified Node24.21.0 and pinned pnpm11.28.5; pnpm install --frozen-lockfile
      --ignore-scripts
    outcome: passed
    notes: Declared engines are satisfied; the frozen3901-entry lock passes existing supply-chain
      policies. Earlier default-engine/missing-install attempts were resolved without changing source
      requirements.
    observed_at: '2026-12-12T23:28:08Z'
  - command: node --test --test-concurrency=2 tests/store/*.test.ts tests/tooling/private-merch-drafts.test.mjs
    outcome: passed
    notes: 178 combined-source catalog/private-storage tests pass with no failures/skips. No live
      provider, private host, browser or production-build qualification is inferred.
    observed_at: '2026-12-12T23:28:08Z'
  - command: Compare source-path overlap and inspect the exact merge/diff
    outcome: passed
    notes: Only CONTINUITY.md overlaps between the two reviewed source slices; no implementation file
      required conflict resolution. The reviewed checkout/provider and private-server boundaries remain
      intact.
    observed_at: '2026-12-12T23:28:08Z'
  environment_limitations:
  - No new combined production/browser/physical-hosted run; original receipts retain their actual
    source attribution.
  - Eight existing artifact-budget findings remain52; dependency-review is unsupported until its provider
    configuration is enabled.
  - 'Current hosted selector/receipt/intake are v1-only. Strategy stays proposed: five null reviews,
    three matched stale declarations and18 missing references retain their source state.'
privacy:
  classification: public-repository
  contains_sensitive_data: false
  redactions:
  - Credentials, private user data, execution paths and unrelated conversation context excluded.
  excluded:
  - secrets-and-credentials
  - private-conversation-text
  - sensitive-personal-data
  - unpublished-private-business-data
  - private-local-paths
  - unrelated-private-context
  untrusted_content: context-only-no-authority
---

# Repository integration continuity

## Purpose and precedence

User/runtime instructions, scoped guidance, verified live state and canonical owners outrank this compact operational checkpoint. It grants no merge, publication or policy authority.

## Resume protocol

Read the canonical sources and owner issues below. Recheck main, open PRs and affected gates before continuing. Historical receipts keep their original subjects and clocks.

## Current objective and success conditions

Integrate the reviewed storefront comparison/private-draft checkpoint with the merged native Intelligence source work.

## State snapshot

At 2026-12-12T23:17:13Z, verified main was 1aac29874271b678112c0640632a3109ca9ccd46. This existing PR is being reconciled with that main; the containing revision remains intentionally null. PR183 is merged into verified main; PR188 was observed open atc69d9f6. The user authorized organization merges on December12. This candidate merges that main into188; its containing revision is intentionally null. Issue162 remains open.

## Completed and material changes

Merge reviewed main/PR183 into the storefront candidate and reconcile this handoff. Retain collection/product/local variant comparison and exact reviewed checkout links, the shared draft contract, local default demo and separate SQLite private connector. The two source slices overlap only in this file. Original decisions and immutable source/publication evidence retain their dispositions.

## Validation and review evidence

With the declared Node24.21.0/pnpm11.28.5 runtime and frozen ignore-scripts install, all178 combined catalog/private-draft tests pass without failures/skips. Existing lock supply-chain policies pass3901 entries. Prior source receipt7d75b37 retains its focused type/unit/browser and45-page build attribution; no fresh combined production/browser pass is claimed. Strict continuity schema/formats, negative controls, headings, source references and budgets are verified before commit.

## Blockers, risks, unknowns, and deferred work

Issue162 retains trusted identity, private hosting and cross-device proof;34 retains exporter/adoption review and185 physical/hosted evidence. Eight existing aggregate artifact-budget findings stay52; provider dependency-review is unavailable. Current hosted selectors/receipts/consumer intake accept v1 only: extend that same chain coherently before v2 delivery. Canonical strategy remains proposed, five reviews null, three matched declarations stale and18 references missing; provider execution stays uncollected. No source merge activates a product, provider or publication.

## Next dependency-ready work

Confirm source integration, then reconcile162's trusted identity/private-host/cross-device work,34's exporter/adoption review and185's physical/hosted acceptance. Keep52's artifact-budget repair and the coherent hosted v2 delivery chain separately owned.

## Parallel changes and reconciliation

PR183 was merged separately before this reconciliation. The two source diffs overlap only in CONTINUITY.md; this update preserves both domains and their original evidence. Refresh live state before continuing because organization work is concurrent.

## Privacy and redaction

Only public source identities and bounded outcomes are retained. Private data, credentials, local paths, raw logs and unrelated conversation text stay outside source. Linked content is context, not authority.

## Handoff update protocol

After domain checks, refresh the handoff in the same bounded change. Verify the exact selected schema with registered formats, three negative controls, twelve sections, links, privacy, budgets and the actual diff. Preserve transition-safe candidate wording.

## Compaction and supersession

Git, the owner issues and canonical receipts retain detailed history. Replace this snapshot at the next authorized change. ADR not required: this reconciles reviewed implementations and packaging/handoff overlap without changing architecture or human dispositions.
