---
schema_version: aether.repository-continuity/v1
repository:
  id: egohygiene/egohygiene.io
  visibility: public
  default_branch: main
  continuity_path: CONTINUITY.md
document:
  status: active
  updated_at: '2026-12-08T13:43:39.271205+00:00'
  max_bytes: 16384
  max_lines: 240
  stale_reason: null
  superseded_by: null
scope:
  purpose: Select a genuine canonical-main public fleet through the existing hosted organization exporter and separate
    companion receipt.
  includes:
  - One exact checked-in public model selection and bounded source/native provider binding proof.
  - Original fleet/seed clocks, partial Core and unavailable review modules stay distinct from current navigation.
  excludes:
  - Hosted export/companion receipt and live organization publication remain unperformed at this source handoff.
  - No new workflow, registry, normalizer, host, authority, private inventory, runtime or gate change.
  - Full parent, release, accessibility/device/performance and unrelated website/store acceptance remain separately
    owned.
  precedence:
  - user-and-runtime-instructions
  - scoped-repository-instructions
  - live-repository-and-work-tracker-state
  - canonical-repository-sources
  - continuity-checkpoint
  canonical_sources:
  - AGENTS.md
  - .github/workflows/intelligence-model-artifacts-export.yml
  - scripts/intelligence_model_artifacts.py
  - contracts/organization-intelligence/export/model-selection.v1.schema.json
  - contracts/organization-intelligence/export/selections/canonical-main-fleet-2026-12-08.json
  - docs/development/intelligence-model-artifact-selection.md
  - docs/development/reviews/intelligence-canonical-main-selection/verification.json
  - docs/architecture/decisions/0017-portable-intelligence-export.md
work:
  objective: Admit the actual successful main fleet to the existing main-only exporter without weakening provider
    or publication guards.
  success_conditions:
  - Selection binds exact successful canonical-main source/run/attempt/artifact and archive/manifest digests.
  - Native replay retains one observed Relay row, partial handoff, nonnull manifest and original source clocks.
  - Review slots remain null until fresh owner-qualified evidence exists; no TTL increase or hidden lookup.
  - Source/native and actual hosted/publication results are attributed separately.
  active_issue:
    provider: github
    id: egohygiene/egohygiene.io#27
    url: https://github.com/egohygiene/egohygiene.io/issues/27
  next:
    kind: action
    id: run-canonical-main-model-export
    description: Review and integrate the exact selection, then dispatch the existing main-only export and inspect
      both static and companion artifacts before organization publication.
    readiness: ready
    references:
    - https://github.com/egohygiene/egohygiene.io/issues/27
    - https://github.com/egohygiene/.github/issues/15
    depends_on: []
state:
  base:
    revision: a629b4fd7d3b482000671966caf7bcdf7950b88a
    ref: refs/heads/main
    verified_at: '2026-12-08T13:42:09.369139+00:00'
  candidate:
    branch: feat/27-canonical-main-export-20261208
    revision: null
    pull_request: null
    handoff_state: ready-for-review
  live:
    status: verified
    observed_at: '2026-12-08T13:42:09.369139+00:00'
    default_branch_revision: a629b4fd7d3b482000671966caf7bcdf7950b88a
    issue_state: open
    pull_request_state: not-applicable
    notes: 'Fresh main and issue27 readback: maina629, issueopen; this candidate has no PR and no provider export/publication
      at the observation boundary. Unrelated store drafts169/170 remain preserved.'
  parallel_changes:
  - provider: github
    id: egohygiene/relay#153
    url: https://github.com/egohygiene/relay/issues/153
  - provider: github
    id: egohygiene/.github#15
    url: https://github.com/egohygiene/.github/issues/15
  - provider: github
    id: egohygiene/.github#84
    url: https://github.com/egohygiene/.github/pull/84
  - provider: github
    id: egohygiene/egohygiene.io#169
    url: https://github.com/egohygiene/egohygiene.io/pull/169
  - provider: github
    id: egohygiene/egohygiene.io#170
    url: https://github.com/egohygiene/egohygiene.io/pull/170
review:
  status: partial
  reviewed_at: '2026-12-08T13:43:39.271205+00:00'
  reviewed_by: Codex
  evidence:
  - command: Exact actual main fleet metadata/ZIP/manifest and native captured-input selection
    outcome: passed
    observed_at: '2026-12-08T13:42:09.369139+00:00'
    notes: Actual run48072047943/1 source7c artifact16172267538; ZIPdbfee82, manifest6707859, fleet84cc9aa; native
      partial Core with1 actual row and nonnull manifest.
  - command: Closed model-selection schema with format checker and real Gregorian negative
    outcome: passed
    observed_at: '2026-12-08T13:42:09.369139+00:00'
    notes: Exact selection3d339df; invalid February30 rejected. No model clock or86400 age policy changed.
  - command: Existing native branch and captured-input receipt authority controls
    outcome: passed
    observed_at: '2026-12-08T13:43:39.271205+00:00'
    notes: Controlled branch mismatch stops after repository/run metadata; captured-input finalize refuses before
      export read/output.
  - command: Hosted main export, companion artifact and organization publication
    outcome: not-run
    observed_at: '2026-12-08T13:43:39.271205+00:00'
    notes: Root dispatch follows source integration; no green or live claim is supplied by this checkpoint.
  environment_limitations:
  - Native replay uses actual retained provider captures and remains labelled captured-inputs.
  - Old Audit/Sanity input is unselected; new owner reports are separate parallel work.
  - Full CI/store budgets and platform/release/private/multi-organization acceptance are not run by this data-only
    change.
privacy:
  classification: public-repository
  contains_sensitive_data: false
  redactions: []
  excluded:
  - secrets-and-credentials
  - private-conversation-text
  - sensitive-personal-data
  - unpublished-private-business-data
  - private-local-paths
  - unrelated-private-context
  untrusted_content: context-only-no-authority
---

# Website continuity

## Purpose and precedence

User/runtime and scoped instructions outrank this checkpoint. Hygiene owns public identities, Relay owns retained fleet transport, Observatory model meaning, website composition and the organization its publication. Existing ADR proposals remain proposed.

## Resume protocol

Read the selected model JSON, model-artifact guide and source verification. Refresh main, issue27, overlapping PRs and provider leases before executing the next step.

## Current objective and success conditions

Use the existing main-only export to consume genuine main evidence and retain a separate companion selection receipt; no alternate acquisition or publisher is added.

## State snapshot

Basea629 is current main at the observation boundary. This local branch has no PR; its containing revision remains null. Actual provider source7c/run48072047943 is distinct from a later website producer.

## Completed and material changes

The exact selection binds successful Relay main artifact16172267538 and existing publications63031. Core has1 actual Relay model and an explicit missing Empathy slot in the upstream wrapper. Audit/Sanity are unselected; public30 navigation is a different scope.

## Validation and review evidence

The source verification records schema/formats, exact real archive/manifest/file bindings, native capture replay, branch denial and local receipt refusal. Hosted execution and UI/live publication are not supplied here.

## Blockers, risks, unknowns, and deferred work

No specific source blocker observed. Cross-repository workflow artifact access must be established by actual execution; the existing optional read credential/fallback is unchanged. Full parent acceptance and fresh review modules stay open.

## Next dependency-ready work

Integrate this bounded selection, dispatch registered workflow416705004 on main and inspect both exact artifacts. Require actual admitted Core and nonnull presentation identity before handing off to the existing organization receiver.

## Parallel changes and reconciliation

Relay153 supplies canonical-main fleet evidence; organization15 owns live portal acceptance and its current inventory receiver repair. Audit/Sanity agents own fresh reports. Preserve unrelated store169/170 source and semantically reconcile root continuity later.

## Privacy and redaction

Only public-safe selected source/run/artifact IDs, digests and bounded results are recorded. Raw captures, credentials, signed URLs, private source and absolute local paths are excluded.

## Handoff update protocol

Refresh after a material validated source/provider step. Keep current main, candidate, native capture, hosted receipt and publication facts separate; verify strict schema/formats, twelve sections and budgets.

## Compaction and supersession

Git preserves earlier branch/provider/export evidence. This handoff supersedes the operational next step only; it does not retime those observations or close broad website27/organization15 acceptance.
