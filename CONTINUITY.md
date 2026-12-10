---
schema_version: aether.repository-continuity/v1
repository:
  id: egohygiene/egohygiene.io
  visibility: public
  default_branch: main
  continuity_path: CONTINUITY.md
document:
  status: active
  updated_at: '2026-12-10T02:58:47Z'
  max_bytes: 16384
  max_lines: 240
  stale_reason: null
  superseded_by: null
scope:
  purpose: Upgrade the organization dashboard presentation while retaining the existing evidence and publication
    contracts.
  includes:
  - Sidebar, compact header, decorative mountain overview and five focused overview tabs.
  - Existing endpoint presentation, routes, graph, repository returns, theme and progressive no-JavaScript content.
  - Bounded source/browser qualification followed by the existing export, review and Pages publication chain.
  excludes:
  - No new collector, schema, source packet, publisher or library migration.
  - No model retiming, invented roadmap dates, health scores or completion claims.
  - Broad CI, device/AT/performance acceptance and parent closure remain separate.
  precedence:
  - user-and-runtime-instructions
  - scoped-repository-instructions
  - live-repository-and-work-tracker-state
  - canonical-repository-sources
  - continuity-checkpoint
  canonical_sources:
  - AGENTS.md
  - apps/egohygiene.io/src/features/intelligence/IntelligencePage.tsx
  - apps/egohygiene.io/src/features/intelligence/export/IntelligenceShell.tsx
  - apps/egohygiene.io/src/features/intelligence/dashboard-tabs.ts
  - contracts/organization-intelligence/export/selections/canonical-main-enriched-2026-12-09.json
  - docs/development/intelligence-workspace-ui.md
  - .github/workflows/intelligence-model-artifacts-export.yml
work:
  objective: Publish a clearer organization workspace with sidebar navigation and focused tabs using authentic
    retained evidence.
  success_conditions:
  - A visual overview leads to repositories, relationship map, detailed views and source coverage.
  - Existing canonical routes, aliases, query/fragment returns and light/dark/system preferences continue to
    work.
  - Original model clocks, partial/unavailable evidence and independent directory counts remain explicit.
  - Actual hosted export, consumer review, recovery point and live successor are qualified separately from local
    source.
  active_issue:
    provider: github
    id: egohygiene/egohygiene.io#177
    url: https://github.com/egohygiene/egohygiene.io/issues/177
  next:
    kind: action
    id: qualify-and-publish-workspace-ui
    description: Build and qualify final functional source, integrate reviewed website source, then qualify
      actual export/review/Pages artifacts and the live successor.
    readiness: ready
    references:
    - https://github.com/egohygiene/egohygiene.io/issues/177
    - https://github.com/egohygiene/.github/issues/15
    depends_on: []
state:
  base:
    revision: 69f22441b585c554dd6482f619fb3f67e540d974
    ref: refs/heads/main
    verified_at: '2026-12-10T02:58:47Z'
  candidate:
    branch: feat/intelligence-dashboard-ui-20261210
    revision: f774f0e4f9ed4c611b042a5e35c5342db6d5e83e
    pull_request: null
    handoff_state: in-progress
  live:
    status: verified
    observed_at: '2026-12-10T02:58:47Z'
    default_branch_revision: 69f22441b585c554dd6482f619fb3f67e540d974
    issue_state: open
    pull_request_state: not-applicable
    notes: Actual website main and issue177 were refreshed. Candidatef774 identifies final functional source,
      not this documentation commit. Initial189a export/browser evidence stays separate; final export, browser
      and native intake compatibility checks are pending. No UI PR or hosted successor is claimed.
  parallel_changes:
  - provider: github
    id: egohygiene/.github#15
    url: https://github.com/egohygiene/.github/issues/15
  - provider: github
    id: egohygiene/egohygiene.io#27
    url: https://github.com/egohygiene/egohygiene.io/issues/27
review:
  status: partial
  reviewed_at: '2026-12-10T02:58:47Z'
  reviewed_by: Codex
  evidence:
  - command: Targeted Biome checks and clean retained-model local export
    outcome: passed
    observed_at: '2026-12-10T02:58:47Z'
    notes: Initial functional189a;53 files/39 routes; manifest3ff01ca8183696368c6184a7908874a1af655f3cf86165ef12d5347d439ab21f.
      Evaluation and module clocks unchanged.
  - command: Initial scoped Chromium UI review
    outcome: limited
    observed_at: '2026-12-10T02:58:47Z'
    notes: Initial189a passes tabs/keyboard/history/search/deep evidence and five-tab layouts at1536/1280/390/320.
      Work/Compare alias destinations corrected in f774; final export/browser/native compatibility checks pending.
  - command: Actual hosted UI export, consumer review and live publication
    outcome: not-run
    observed_at: '2026-12-10T02:58:47Z'
    notes: Existing provider workflows follow source integration; local artifacts cannot mint provider or deployment
      receipts.
  environment_limitations:
  - Published historical snapshot keeps evaluation2026-12-09T11:38:30Z, Core11:16:04Z and Audit/Sanity2026-12-08T14:05:24Z.
  - A presentation successor is not fresh model evidence; a new evaluation requires policy-valid sources.
  - Broad CI, real-device/AT/performance and parent acceptance remain separate.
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

# Repository continuity

## Purpose and precedence

Make the existing organization dashboard easier to navigate. User/runtime instructions and canonical source take precedence over dated checkpoints.

## Resume protocol

Read AGENTS, this checkpoint and the workspace UI handoff. Refresh actual main, issue/PR and publication facts before provider actions; root owns provider writes.

## Current objective and success conditions

Publish the sidebar, visual overview and five tabs while preserving authentic evidence, canonical routes, aliases, repository returns, theme and no-JavaScript access.

## State snapshot

Website main69f2244 and open issue177 were refreshed at02:58:47Z. Branch feat/intelligence-dashboard-ui-20261210 has final functional f774f0e. No UI PR exists at this checkpoint; final export/browser/native intake compatibility review is pending. The prior organization publication6c2fef9c remains separate.

## Completed and material changes

Added shared shell/header, decorative mountain summary and focused overview tabs; folded endpoint provenance into native disclosures. Existing website Card/theme packages and organization artwork are reused. Holon migration is separate.

## Validation and review evidence

Initial clean189a export passes:53 files/39 routes, manifest3ff01ca8. Targeted Biome passes. Initial desktop/mobile captures have no body overflow or page/request failures. Initial review passes tabs/keyboard/history/search/deep evidence and four widths. Work/Compare aliases are corrected in final f774 source; final export/browser/native intake compatibility checks remain pending.

## Blockers, risks, unknowns, and deferred work

No new data freshness is claimed. Historical partial/unavailable coverage, human dispositions and original clocks remain. Source/browser review is distinct from actual hosted export, consumer intake, recovery and live qualification. Broad CI/device/AT/performance acceptance is separate.

## Next dependency-ready work

Build and qualify final source, integrate reviewed website source, dispatch existing416705004 with unchanged dated selection/hash, then qualify actual export/companion, organization review, source selection and Pages prepare/publish with prior-site recovery.

## Parallel changes and reconciliation

Website177 owns this UI slice; website27/organization15 retain wider acceptance. Preserve existing native owner refs, selected models, publication map, immutable source packet and unrelated store work.

## Privacy and redaction

Commit public-safe source identifiers and admitted hashes only. Signed URLs, credentials, archives, raw captures and private staging paths remain outside source.

## Handoff update protocol

Update after actual source integration and publication. Bind tested functional revisions rather than the containing documentation commit; validate strict formats, twelve sections and fixed budgets.

## Compaction and supersession

This checkpoint replaces the stale operational next action, preserving prior dated source/publication receipts in the context ledger. It does not close broad parents or ratify architecture.
