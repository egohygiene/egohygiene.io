---
schema_version: aether.repository-continuity/v1
repository:
  id: egohygiene/egohygiene.io
  visibility: public
  default_branch: main
  continuity_path: CONTINUITY.md
document:
  status: active
  updated_at: '2026-12-10T03:20:57Z'
  max_bytes: 16384
  max_lines: 240
  stale_reason: null
  superseded_by: null
scope:
  purpose: Record the actual published organization workspace UI and its bounded provider, native and live-browser
    qualification.
  includes:
  - Sidebar, compact header, decorative mountain overview and five focused overview tabs.
  - Existing endpoint presentation, routes, graph, repository returns, theme and progressive no-JavaScript
    content.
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
  objective: Preserve the delivered sidebar and five-tab organization workspace with exact source/publication
    provenance and unchanged historical evidence.
  success_conditions:
  - A visual overview leads to repositories, relationship map, detailed views and source coverage.
  - Existing canonical routes, aliases, query/fragment returns and light/dark/system preferences continue to
    work.
  - Original model clocks, partial/unavailable evidence and independent directory counts remain explicit.
  - Actual hosted export, consumer review, recovery point and live successor are qualified separately from
    local source.
  active_issue:
    provider: github
    id: egohygiene/egohygiene.io#27
    url: https://github.com/egohygiene/egohygiene.io/issues/27
  next:
    kind: action
    id: review-published-workspace-ui
    description: Integrate this documentation-only delivery checkpoint, return the live dashboard link and
      review UI refinements with the user; wider acceptance remains with existing parents.
    readiness: ready
    references:
    - https://github.com/egohygiene/egohygiene.io/pull/178
    - https://github.com/egohygiene/.github/pull/92
    depends_on: []
state:
  base:
    revision: 3841e82ddc967c1357694d652ad7b442847e0b92
    ref: refs/heads/main
    verified_at: '2026-12-10T03:19:26Z'
  candidate:
    branch: docs/intelligence-workspace-live-20261210
    revision: null
    pull_request: null
    handoff_state: ready-for-review
  live:
    status: verified
    observed_at: '2026-12-10T03:19:26Z'
    default_branch_revision: 3841e82ddc967c1357694d652ad7b442847e0b92
    issue_state: open
    pull_request_state: not-applicable
    notes: UI PR178 merged atW2; issue177 closed. Organization PR92 merged atP2 81825ebb640e16f8c5f9539fc318c78ea8c88fe0;
      Pages48462916233/1 whole success serves publication753bcbd99aec2ffe88086d402d9ff6a77e41353dafebeaaa25212e0b5996197e.
      Actual TLS browser and native live receipt pass. This candidate is documentation-only and has no PR yet;
      official tar payload matches the validated site (empty .nojekyll control excluded); independent 90-day
      prior recovery qualification passes. No restore or fresh full prior-site HTTP proof is claimed.
  parallel_changes:
  - provider: github
    id: egohygiene/egohygiene.io#177
    url: https://github.com/egohygiene/egohygiene.io/issues/177
  - provider: github
    id: egohygiene/egohygiene.io#178
    url: https://github.com/egohygiene/egohygiene.io/pull/178
  - provider: github
    id: egohygiene/.github#92
    url: https://github.com/egohygiene/.github/pull/92
  - provider: github
    id: egohygiene/.github#15
    url: https://github.com/egohygiene/.github/issues/15
review:
  status: passed
  reviewed_at: '2026-12-10T03:20:57Z'
  reviewed_by: Codex
  evidence:
  - command: Actual retained-model E2 and native organization R2 qualification
    outcome: passed
    observed_at: '2026-12-10T03:19:26Z'
    notes: E248461416011/1 atW2 and R248461935284/1 atcb8c4d4 whole success. Original53files/39routes and genuine
      companion byte-join exact native97 replay; original module hashes and clocks unchanged.
  - command: Actual Pages prepare and publication
    outcome: passed
    observed_at: '2026-12-10T03:19:26Z'
    notes: Prepare48462474680 and publish48462916233/1 whole success atP281825ebb. Candidate native Relay97/Hygiene6aa
      and deployable checks pass; publication753bcbd9 serves W2.
  - command: Actual public TLS browser and native live verification
    outcome: passed
    observed_at: '2026-12-10T03:19:26Z'
    notes: Seven browser groups pass:39 canonical/alias entries, desktop1536/mobile390 tabs/search/sidebar/graph/themes,9
      native repository return journeys, noJS5panels, no browser/request/HTTP errors. Native53-file TLS receipt
      SHA2565ecde9aefbe293762f4bdc8d2297f00901581b4ec35dbef468a26275136594b3 at03:16:01Z.
  - command: Actual official Pages payload and independent current HTTP content
    outcome: passed
    observed_at: '2026-12-10T03:19:15Z'
    notes: Actual publish handoff equals qualified prepare bytes. Official tar has53 payload files equal validated
      site except empty .nojekyll control; no HTTP control-marker claim. Independent52 producer HTTP contents
      and publication manifest match stable753 before/after. Full54 local native check passes. Prior recovery
      qualification passes separately below.
  - command: Independent actual 90-day prior-site recovery qualification
    outcome: passed
    observed_at: '2026-12-10T03:20:57Z'
    notes: Recovery artifact16363115641 authenticates all54 prior6c2 site bytes and native P2 check. Source-bound
      digest/size, safe inventories and expiry2027-03-10T03:15:17Z match90-day retention. Retain completed03:15:51Z
      before official packaging/deployment. Evidence joins new753/P2/R2/c096 and live03:16:01Z receipt; no
      restore or fresh full prior HTTP proof claimed.
  environment_limitations:
  - Published snapshot evaluation2026-12-09T11:38:30Z; Core2026-12-09T11:16:04Z and Audit/Sanity2026-12-08T14:05:24Z
    remain unchanged.
  - Presentation publication does not refresh model evidence or imply human ratification, stable release or
    broad parent closure.
  - Broad CI, real-device/AT/performance and organization-wide acceptance remain separate.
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

Preserve the delivered organization workspace and exact evidence boundaries. User/runtime instructions and canonical sources take precedence over dated checkpoints.

## Resume protocol

Read AGENTS, this checkpoint and the dated context ledgers. Refresh provider facts before new actions. This documentation successor does not require rebuilding or republishing the delivered UI.

## Current objective and success conditions

The sidebar, mountain overview, five focused tabs and folded endpoint provenance are live. Keep canonical/alias routes, repository returns, themes and no-JavaScript access with authentic historical evidence.

## State snapshot

UI PR #178 merged at3841e82; issue #177 closed. Organization PR #92 merged at81825ebb. Actual Pages48462916233/1 serves publication753bcbd9 at https://egohygiene.github.io/.github/intelligence/. This documentation-only branch has no PR and no self-bound revision.

## Completed and material changes

Website Card/theme components and organization artwork are reused. Actual E2 48461416011 and R2 48461935284 preserve53 producer files/39 routes and the genuine companion. Original source packet, navigation map and module clocks remain unchanged.

## Validation and review evidence

Actual provider E/R, Pages prepare/publish and native candidate checks pass. Actual normal-TLS browser passes seven groups including desktop/mobile, all39 entries, themes, graph,9 native repository returns and noJS. Native53-file live receipt at03:16:01Z passes. Actual official 53-file tar payload and independent current 52 producer HTTP contents plus publication manifest match; empty .nojekyll is a distinct control marker. Independent 90-day recovery qualification passes: artifact16363115641 authenticates all54 prior6c2 site bytes, retained at03:15:51Z before packaging/deployment, expiry2027-03-10T03:15:17Z.

## Blockers, risks, unknowns, and deferred work

No new model freshness, clean audit, human ratification, stable release or broad parent acceptance is inferred. Real-device/AT/performance and broad CI remain separate. Recovery verification authenticates retained prior bytes; no restore or fresh full prior-site HTTP proof is claimed.

## Next dependency-ready work

Integrate this bounded documentation checkpoint and review the delivered UI with the user. Return the live organization link to the user; further UI refinements can follow review without repeating this publication.

## Parallel changes and reconciliation

Website177 is the delivered UI slice; website27 and organization15 retain broader acceptance. Preserve unrelated store work, original dated receipts, native owners, selected model bytes and immutable source packet.

## Privacy and redaction

Only public source/run identifiers, admitted hashes and public links belong here. Credentials, signed URLs, raw archives and private staging paths stay outside source.

## Handoff update protocol

Update using actual provider/artifact observations. Keep the containing documentation candidate revision null; validate strict date/URI formats, closed references, twelve sections and fixed budgets.

## Compaction and supersession

This delivery checkpoint replaces the former pending source/publication next action. Prior dated entries remain historical; broad parents and architecture/human decisions stay separate.
