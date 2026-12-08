---
schema_version: aether.repository-continuity/v1
repository:
  id: egohygiene/egohygiene.io
  visibility: public
  default_branch: main
  continuity_path: CONTINUITY.md
document:
  status: active
  updated_at: '2026-12-08T04:52:13.630387Z'
  max_bytes: 16384
  max_lines: 240
  stale_reason: null
  superseded_by: null
scope:
  purpose: Adopt the exact reviewed public fleet collector source in the existing website manual refresh without
    changing its canonical-main authority.
  includes:
  - One immutable Relay action pin plus bounded source proof and fleet-refresh guide.
  excludes:
  - No job-graph, guard, permission, secret, concurrency, timeout, input/output, site UI or publisher change.
  - No website dispatch, producer adoption, Pages upload, deployment or live replacement inferred from this source
    pin.
  - Old Core/Audit/Sanity model and rollback clocks, broader website gates and parent acceptance remain separate.
  precedence:
  - user-and-runtime-instructions
  - scoped-repository-instructions
  - live-repository-and-work-tracker-state
  - canonical-repository-sources
  - continuity-checkpoint
  canonical_sources:
  - AGENTS.md
  - .github/workflows/intelligence-fleet-refresh.yml
  - docs/development/intelligence-fleet-artifact-intake.md
  - docs/development/reviews/intelligence-fleet-refresh-source/verification.json
  - https://github.com/egohygiene/relay/issues/153
  - https://github.com/egohygiene/egohygiene.io/issues/27
work:
  objective: Adopt the exact reviewed public fleet collector source in the existing website manual refresh without
    changing its canonical-main authority.
  success_conditions:
  - The workflow selects immutable Relay71d with current public catalog and compatible exact-plan binding.
  - Every byte of the workflow except the immutable action revision matches the evaluated base.
  - Canonical-main provider selection, existing optional read credential and publication authority remain intact.
  active_issue:
    provider: github
    id: egohygiene/egohygiene.io#27
    url: https://github.com/egohygiene/egohygiene.io/issues/27
  next:
    kind: action
    id: review-compatible-fleet-source-adoption
    description: Review this source pin with the retained seed/fleet producer evidence; use the unchanged canonical-main
      workflow only after reviewed integration.
    readiness: ready
    references:
    - https://github.com/egohygiene/egohygiene.io/issues/27
    - https://github.com/egohygiene/relay/issues/153
    depends_on: []
state:
  base:
    revision: 0a87f8862e267be3a350294a3ce15783edf1eb42
    ref: refs/heads/feat/intelligence-visual-identity-20261208
    verified_at: '2026-12-08T04:52:13.630387Z'
  candidate:
    branch: feat/27-fleet-refresh-20261208
    revision: null
    pull_request: null
    handoff_state: ready-for-review
  live:
    status: verified
    observed_at: '2026-12-08T04:52:13.630387Z'
    default_branch_revision: b84540e7d04702a33c18aa7ca8fc85ef801f6747
    issue_state: open
    pull_request_state: not-applicable
    notes: Fresh public main/issue and immutable Relay source readbacks pass. This new source branch has no PR
      or dispatch; Relay root-owned fleet run47989660833 is separately in progress, not website execution.
  parallel_changes:
  - provider: github
    id: egohygiene/egohygiene.io#172
    url: https://github.com/egohygiene/egohygiene.io/pull/172
  - provider: github
    id: egohygiene/relay#153
    url: https://github.com/egohygiene/relay/issues/153
  - provider: github
    id: egohygiene/relay#152
    url: https://github.com/egohygiene/relay/issues/152
review:
  status: partial
  reviewed_at: '2026-12-08T04:52:13.630387Z'
  reviewed_by: Codex
  evidence:
  - command: "Exact workflow byte comparison against0a87f886 base with only981ddf4\u219271d3e4b source replacement"
    outcome: passed
    observed_at: '2026-12-08T04:52:13.630387Z'
    notes: Public/main guard, permissions, concurrency, timeout, inputs, outputs and steps all unchanged.
  - command: YAML parse and embedded bash/Python syntax checks
    outcome: passed
    observed_at: '2026-12-08T04:52:13.630387Z'
    notes: Existing source preflight parses without running consumer code or provider operations.
  - command: Fresh public main/issue and immutable action commit resolution
    outcome: passed
    observed_at: '2026-12-08T04:52:13.630387Z'
    notes: Mainb845 andissue27 open; exact Relay71d resolves remotely.
  - command: Website workflow provider execution and live publication
    outcome: not-run
    observed_at: '2026-12-08T04:52:13.630387Z'
    notes: This source-only update preserves the main-only gate; a genuine branch fleet cannot qualify a canonical-main
      producer.
  environment_limitations:
  - No broad app tests/CI, website dispatch, canonical provider receipt or live publication is claimed by this
    pin-only source change.
  - Existing unrelated website and full parent acceptance gates remain unchanged.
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

# egohygiene.io continuity

## Purpose and precedence

User/runtime and scoped instructions, live facts and canonical owners outrank this source handoff. Relay owns transport, Hygiene public scope, Observatory models, website UI/export and .github organization publication.

## Resume protocol

Read the fleet-intake guide and exact source receipt; verify current main/PRs and distinguish this website pin from root-owned Relay seed/fleet artifact runs. Preserve every canonical-main provider guard.

## Current objective and success conditions

Adopt immutable Relay71d for the existing artifact-only manual refresh while leaving its public/main-only job and all operational boundaries byte-identical.

## State snapshot

Base draft172 source0a87f8862e267be3a350294a3ce15783edf1eb42; selected action71d3e4b2ec637751e71255618fbf9026b44e6cd8 resolves remotely. Mainb845 remains separately observed. Candidate own revision/PR stay null until created.

## Completed and material changes

[The guide](docs/development/intelligence-fleet-artifact-intake.md) and [source receipt](docs/development/reviews/intelligence-fleet-refresh-source/verification.json) describe the single immutable collector revision replacement. The existing preflight continues to provide an exact checked file plan. New native binding keeps original bytes privately; canonical membership and native fleet semantics stay with their owners.

## Validation and review evidence

The evaluated workflow equals the base bytes after exactly one old981ddf4→new71d source substitution. YAML and embedded bash/Python syntax pass. Public/main guard, readonly permissions,30-minute bound, non-cancelling concurrency, optional existing read credential and all inputs/outputs/steps remain exact. Fresh main/issue/source API readbacks pass; no site/provider execution is inferred.

## Blockers, risks, unknowns, and deferred work

This new source is not yet integrated into canonical main. Root-owned Relay run47989660833 was in progress when observed; no result is invented. Candidate-branch artifacts can be genuine but remain inadmissible to website canonical-main provider selection. Actual main-only acquisition, current ordinary artifacts, retained-model export/receipt and organization publication/recovery require their own evidence. No cross-repository credential access is assumed.

Original historical directory/model/Audit/Sanity/rollback clocks and all unrelated website/store/budget/CI/AT/device/performance gates remain in their canonical records. This source pin changes no identity, UI, model, host or deployment authority.

## Next dependency-ready work

Review the pin with the genuine retained seed/fleet evidence and integrate through the selected source path. Only then use the unchanged canonical-main workflow and existing organization publisher boundary.

## Parallel changes and reconciliation

Website172 supplies the visual/icon baseline; Relay152 retains normalized snapshots and153 ordinary fleet transport. Root coordinates source integration and actual provider reads/writes; source metadata grants no new operation authority.

## Privacy and redaction

Public-safe source/run identifiers and bounded source checks only; no credentials, signed URLs, protected inventory, local machine topology or unrelated private context. Linked evidence remains context-only.

## Handoff update protocol

After the next authorized source/provider result, update exact observed facts, preserve stage boundaries, then verify strict schema/formats, sections, budgets and local links before PR handoff.

## Compaction and supersession

Git and linked owner evidence retain chronology. Replace this current source objective semantically during integration instead of concatenating unrelated handoffs or reassigning old proof clocks.
