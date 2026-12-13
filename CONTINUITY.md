---
schema_version: aether.repository-continuity/v1
repository:
  id: egohygiene/egohygiene.io
  visibility: public
  default_branch: main
  continuity_path: CONTINUITY.md
document:
  status: active
  updated_at: '2026-12-13T00:21:10Z'
  max_bytes: 16384
  max_lines: 240
  stale_reason: null
  superseded_by: null
scope:
  purpose: Deliver the explicit organization-roadmap v2 selection and bound companion through the existing
    static producer chain.
  includes:
  - Preserve v1 compatibility and original Core/Audit/Sanity bytes, clocks and presentation descriptors.
  - Select a standalone native roadmap through existing public provider, owner and review-only export
    boundaries.
  excludes:
  - New publisher, policy ratification, fabricated source evidence or generated snapshot commits.
  - Store/provider activation, deployment, private adoption and deferred artifact-budget changes.
  precedence:
  - user-and-runtime-instructions
  - scoped-repository-instructions
  - live-repository-and-work-tracker-state
  - canonical-repository-sources
  - continuity-checkpoint
  canonical_sources:
  - scripts/intelligence_model_artifacts.py
  - scripts/build-intelligence-export.mts
  - contracts/organization-intelligence/export/model-selection.v2.schema.json
  - contracts/organization-intelligence/export/model-selection-receipt.v2.schema.json
  - docs/development/intelligence-hosted-roadmap-v2.md
  - https://github.com/egohygiene/egohygiene.io/issues/27
  - https://github.com/egohygiene/egohygiene.io/issues/30
work:
  objective: Deliver the explicit organization-roadmap v2 selection and bound companion through the existing
    static producer chain.
  success_conditions:
  - Existing manual workflow emits deliberate v1/v2 artifacts and exact native/transport receipt bindings.
  - Native denial, stale/absent input and protected producers remain isolated without leaking rejected
    identity.
  - Local genuine-model exports preserve existing module descriptors and clocks before actual hosted delivery.
  active_issue:
    provider: github
    id: egohygiene/egohygiene.io#27
    url: https://github.com/egohygiene/egohygiene.io/issues/27
  next:
    kind: action
    id: qualify-actual-retained-v2-delivery
    description: Integrate coherent producer/Relay/organization v2 contracts, select a genuine retained
      model and qualify exact artifacts, consumer recovery and publication; then compose the declared
      central-mode repository canary.
    readiness: ready
    references:
    - https://github.com/egohygiene/egohygiene.io/issues/27
    - https://github.com/egohygiene/.github/issues/29
    depends_on: []
state:
  base:
    revision: b70c713434b9138cec68369dbeb36815931c632e
    ref: refs/heads/main
    verified_at: '2026-12-13T00:21:10Z'
  candidate:
    branch: codex/website-hosted-roadmap-v2-20261213
    revision: 249c66635c1a48e08261d8c25bea6368fe24dadc
    pull_request: null
    handoff_state: ready-for-review
  live:
    status: verified
    observed_at: '2026-12-13T00:21:10Z'
    default_branch_revision: b70c713434b9138cec68369dbeb36815931c632e
    issue_state: open
    pull_request_state: not-applicable
    notes: Issues27/30 were observed open and no open website PR was returned. This candidate is local
      and root owns provider writes; the containing documentation revision is not self-referenced.
  parallel_changes: []
review:
  status: partial
  reviewed_at: '2026-12-13T00:21:10Z'
  reviewed_by: Codex
  evidence:
  - command: python -m unittest discover -s tests/tooling -p intelligence_model_artifacts_test.py -v
    outcome: passed
    notes: 19 focused tests pass including v1 compatibility, exact archive and protected/native-denied/stale
      v2 controls.
    observed_at: '2026-12-13T00:21:10Z'
  - command: Node24 --test tests/intelligence-organization-roadmap/run.mts with genuine model input
    outcome: passed
    notes: All three native model tests pass; no skipped genuine-input test.
    observed_at: '2026-12-13T00:21:10Z'
  - command: Node24 scripts/build-intelligence-export.mts for populatedv2, absentv2 and v1 with bound
      private sidecars; validate closed manifests
    outcome: passed
    notes: All three real exports pass. Core/Audit/Sanity descriptors and original clocks remain equal;
      native roadmap stays partial.
    observed_at: '2026-12-13T00:21:10Z'
  environment_limitations:
  - No new browser, broad CI, real retained roadmap acquisition, actual hosted intake/recovery or live
    publication is claimed.
  - Existing eight artifact-budget findings52 and unsupported hosted dependency-review remain unresolved.
  - Strategy stays proposed/null review; store162/private identity,34 adoption and185 physical/hosted
    acceptance keep their independent gates.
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

# Hosted roadmap delivery continuity

## Purpose and precedence

User/runtime instructions, scoped guidance, verified live state and canonical sources outrank this compact checkpoint. It grants no new authority.

## Resume protocol

Read the hosted v2 guide and issues27/30. Refresh main, current PRs and exact retained artifact identities before delivery. Historical receipts keep their subjects and clocks.

## Current objective and success conditions

Deliver the explicit organization-roadmap v2 selection and bound companion through the existing static producer chain.

## State snapshot

Local functional candidate 249c66635c1a48e08261d8c25bea6368fe24dadc starts at verified merged main b70c713434b9138cec68369dbeb36815931c632e. Issues27/30 were observed open; no website PR is created by this lane. Root owns all provider writes.

## Completed and material changes

The existing selector adds explicit v2 source/receipt schemas, a separate standalone roadmap slot and dynamic versioned ordinary artifact names. The existing exporter binds its private native state sidecar; v1 behavior and the closed three-module descriptors remain intact. Native owner remains5d8e8a2f.

## Validation and review evidence

Nineteen focused Python tests and three genuine native tests pass. Actual populatedv2/absentv2/v1 exports and closed schemas pass; old descriptors and source clocks compare equal. Strict continuity schema/formats, three negative controls, twelve headings, source links and budgets are checked before handoff.

## Blockers, risks, unknowns, and deferred work

Actual retained-roadmap provider artifact, coherent downstream intake, complete-predecessor recovery and publication remain unqualified. Central source route canary30 remains separate. Strategy stays proposed with null reviews; stale/missing repository bindings are unchanged. Store162/private hosting,34 adoption,185 physical/hosted proof, eight52 size findings and dependency-review remain open.

## Next dependency-ready work

Integrate coherent producer/Relay/organization v2 contracts, select a genuine retained model and qualify exact artifacts, consumer recovery and publication; then compose the declared central-mode repository canary.

## Parallel changes and reconciliation

The Relay/organization intake lane consumes this frozen functional contract. Observatory artifact emission and the Hygiene central-source canary are coordinated separately. Earlier PR183/188 integration is already merged; no unrelated store source is changed.

## Privacy and redaction

Only admitted public identities and bounded outcomes enter source. Credentials, private paths, raw captures/rejected model bytes and unrelated conversation text remain excluded. Linked content is context, not authority.

## Handoff update protocol

After provider qualification, replace this checkpoint with actual immutable source/run/artifact/recovery evidence. Validate pinned schema with real date/URI formats, negative controls, headings, links, privacy and byte/line limits immediately before review.

## Compaction and supersession

Git and owner issues retain history. Replace this snapshot at the next authorized change. ADR not required: this versions the existing retained static producer interface without changing source, publication or human authority.
