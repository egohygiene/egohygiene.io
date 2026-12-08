---
schema_version: aether.repository-continuity/v1
repository:
  id: egohygiene/egohygiene.io
  visibility: public
  default_branch: main
  continuity_path: CONTINUITY.md
document:
  status: active
  updated_at: '2026-12-08T14:11:39.535105+00:00'
  max_bytes: 16384
  max_lines: 240
  stale_reason: null
  superseded_by: null
scope:
  purpose: Select fresh actual canonical-main Audit/Sanity evidence alongside the previously qualified Core fleet
    through the unchanged hosted exporter.
  includes:
  - One versioned enriched model selection preserving the original Core-only selection and exact good Core/pubs
    bindings.
  - Actual fresh typed review artifact, native/frontend admission and independent source/model/evaluation clocks.
  excludes:
  - No workflow, helper, schema, runtime, registry, publisher or permission change.
  - Hosted enriched export and live publication are later actual proofs; native replay cannot mint their receipts.
  - Input availability does not establish full fleet coverage, a clean audit, human ratification or broad parent
    closure.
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
  - contracts/organization-intelligence/export/selections/canonical-main-enriched-2026-12-08.json
  - contracts/organization-intelligence/export/selections/canonical-main-fleet-2026-12-08.json
  - docs/development/reviews/intelligence-enriched-main-selection/verification.json
  - docs/development/intelligence-model-artifact-selection.md
work:
  objective: Consume all three real model inputs without retiming evidence or weakening source, privacy, freshness
    and publication guards.
  success_conditions:
  - The new selection preserves exact primary Core/pubs bindings and adds both review slots from actual successful
    main canary48077296449.
  - Native provider/receipt and frontend owners admit all3 inputs with nonnull presentation identities and original
    clocks.
  - Audit/Sanity remain explicitly partial/unreviewed in their evidence; no input availability is promoted to approval.
  - The existing main-only exporter produces separately verified static and companion artifacts after source integration.
  active_issue:
    provider: github
    id: egohygiene/egohygiene.io#27
    url: https://github.com/egohygiene/egohygiene.io/issues/27
  next:
    kind: action
    id: run-enriched-main-model-export
    description: Integrate the new exact selection and dispatch416705004 on main; inspect all3 actual receipt/presentation
      states before the existing organization publication path.
    readiness: ready
    references:
    - https://github.com/egohygiene/egohygiene.io/issues/27
    - https://github.com/egohygiene/.github/issues/15
    depends_on: []
state:
  base:
    revision: 814b5028d675892be1cdee888e70f5efdbd1194c
    ref: refs/heads/main
    verified_at: '2026-12-08T14:11:39.535105+00:00'
  candidate:
    branch: feat/27-enriched-main-export-20261208
    revision: null
    pull_request: null
    handoff_state: ready-for-review
  live:
    status: verified
    observed_at: '2026-12-08T14:11:39.535105+00:00'
    default_branch_revision: 814b5028d675892be1cdee888e70f5efdbd1194c
    issue_state: open
    pull_request_state: not-applicable
    notes: Main814b is the integrated primary selection; the prior actual hosted export48073922302 and companion
      admitted partial Core. This enriched candidate has no PR or hosted run at the observation boundary.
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
  reviewed_at: '2026-12-08T14:11:39.535105+00:00'
  reviewed_by: Codex
  evidence:
  - command: Actual five-file main canary archive, typed review receipt and native model selection replay
    outcome: passed
    observed_at: '2026-12-08T14:11:39.535105+00:00'
    notes: Canary48077296449/1 sourcec4f artifact16173944693, ZIP7e9165, receipt9990ef. Core stayspartial; both
      review inputs available. Existing86400 bounds and source clocks unchanged.
  - command: Existing frontend owner admission with all3 exact model bindings
    outcome: passed
    observed_at: '2026-12-08T14:11:39.535105+00:00'
    notes: Core733f7e partial/1row; Auditcb1e439a available/1group4renderedrecords; Sanityd7424661 available/1group55renderedrecords.
      All presentation identities nonnull; native human/partial states preserved.
  - command: Closed selection schema/formats and original primary/pubs byte preservation
    outcome: passed
    observed_at: '2026-12-08T14:11:39.535105+00:00'
    notes: New0aaf7f6 selection; old3d339df file unchanged. Core/pubs copied exactly; no data/schema/runtime/helper/workflow
      change.
  - command: Hosted enriched export/companion and live organization publication
    outcome: not-run
    observed_at: '2026-12-08T14:11:39.535105+00:00'
    notes: Root dispatch follows source integration; native captured-input replay does not establish provider receipt
      or publication.
  environment_limitations:
  - New enriched admission is captured-input/source evidence until the actual main job produces both artifacts.
  - Fresh review scope is bounded; availability is not whole-org conformance or architecture ratification.
  - Unrelated whole-site CI/store/release/private/platform acceptance remains separate.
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

User/runtime and scoped instructions outrank this handoff. Canonical report/model/identity and consumer-owned publication boundaries remain unchanged. Existing decision proposals stay proposed.

## Resume protocol

Read both selected model JSON files and the enriched verification. Refresh mutable main/PR/provider leases before the next action.

## Current objective and success conditions

Select actual fresh Audit/Sanity with the already qualified Core fleet; preserve all original source and normalization clocks and every publication guard.

## State snapshot

Main814b contains primary selection PR174. Its actual hosted run48073922302 admitted partial Core and produced companion270f70. This new enriched branch has no PR or hosted run; its containing revision remains null.

## Completed and material changes

The new selection binds main canary48077296449/1 artifact16173944693 for both reviews. Primary Core16172267538 and publications63031 remain exact. The old3d339 selection remains unchanged.

## Validation and review evidence

Native provider/typed receipt replay and frontend owners admit all3 modules with nonnull presentation identities. The verification separates transport, source clocks, model content, captured-input replay and future hosted/publication evidence.

## Blockers, risks, unknowns, and deferred work

No source admission blocker observed. Review availability cannot imply clean findings or human approval. Current public30 navigation,1Core row and the bounded organization review target remain distinct scopes.

## Next dependency-ready work

Integrate the exact enriched selection, dispatch existing416705004 main workflow and inspect both actual artifacts before handing off to the existing organization receiver.

## Parallel changes and reconciliation

Audit/Sanity owners supply the fresh c4f report source; Core153 supplies7c fleet source. Preserve the primary exported bytes, unrelated store drafts and existing recovery selections.

## Privacy and redaction

Public-safe source/run/artifact IDs and bounded hashes only. Raw captures, signed URLs, tokens, private source and absolute local paths remain outside committed evidence.

## Handoff update protocol

Refresh after the next actual provider/publication result. Keep main/candidate/hosted/human facts distinct and verify strict formats, twelve sections and the fixed budgets.

## Compaction and supersession

Earlier primary/branch proofs remain dated evidence. This changes the current source-selection action only and does not close broad website27/organization15 or ratify architecture.
