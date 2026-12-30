# Current handoff

## Sprint 3 · storefront and discovery · 2026-12-30

[PR #197](https://github.com/egohygiene/egohygiene.io/pull/197) follows
merged #196 at `b9c3fde`. Use [#193](https://github.com/egohygiene/egohygiene.io/issues/193)
for outstanding acceptance and the [provenance ledger](provenance.md)
for exact revisions. Verify current checks on GitHub before release.

The public build defers Intelligence on shop visits and explains privacy
and download measurement at /privacy. Visitor analytics remain off. All
46 pages pass local inspection. All eight aggregate size limits still fail
under #185, #29 and #52. The [per-visit sample](../development/storefront-transfer-185.md)
measures a separate cost. Normal publication and checkout remain gated.

The private [package rehearsal](../development/package-review-18.md),
[consent study](../architecture/decisions/0025-consent.md),
[proposed funding policy](../architecture/decisions/0027-funding.md),
[knowledge pages](../architecture/decisions/0018-knowledge-source-boundary.md),
[garden preview](../development/garden-review-7.md) and
[launch rehearsal](../development/launch-playbook-5.md) have no release
side effects. #111 and #112 meet their local software scope. No real
taxonomy decisions, music rights, financial commitments, services,
directory submissions or live garden membership are implied.

## Sprint 2 · website and discovery · 2026-12-29

Review [draft #196](https://github.com/egohygiene/egohygiene.io/pull/196)
on `sprint/site-and-discovery`, based on merged #195 (`31858c7`).
The integrated application is `350c7c2`. The [environment decision](../architecture/decisions/0024-preview-environments.md)
is `f60af9d`. [Evidence by issue](provenance.md) and [rolling actions](https://github.com/egohygiene/egohygiene.io/issues/193)
distinguish branch work from production verification.

- Closed against the branch · #28 public ecosystem map, #165 private mug
  inspection, #110 [Dreamscape mock](../development/flow-lab-110.md) and #21
  environment decision. Keep the private studies and fixtures out of the site.
- Six staged owners stay open · #22 approved content and live routes, #90
  and #9 operator/copy review, #184 the [publication register](../development/publication-status-184.md),
  #11 editorial and feed approval, and #15 the [remaining capability decisions](../development/lab-trials-15.md).
- [Dependency review](https://github.com/egohygiene/egohygiene.io/actions/runs/52622051581)
  now passes. #52's eight size checks still block qualification. The full
  website is 1,918,012 raw bytes, 859,246 gzip bytes. Keep thresholds active,
  distinguish transfer per route from storage across the whole build and
  rerun CI with hosted browsers after remediation. #70 native device, zoom
  and assistive technology checks remain open.
- Review copy, private contact ownership and real product/provider facts at
  #115 and #38. #89 A still needs a host decision. The manual local path is
  available. No new public deployment, DNS change, payment, model call or
  release has taken place. Checkout remains disabled.

## Earlier checkpoint · Sprint 1 · website and store · 2026-12-29

Merged [PR #195](https://github.com/egohygiene/egohygiene.io/pull/195) from
`sprint/store-readiness`. The implementation reference is `3e8a735`.
The sprint closed #163, #34, #49, #24, #16, #25 and #17 against the
review branch and existing merged work. Preserve these fixes at integration.
The [evidence ledger](provenance.md) distinguishes checks on earlier
commits from the integrated candidate.

Three issues need further evidence. See [#193](https://github.com/egohygiene/egohygiene.io/issues/193).

- **#29** — Confirm Dependency graph configuration and rerun normal PR
  validation. The service still reports an unsupported repository.
- **#52** — Review aggregate storage and route delivery separately before
  changing any limit. All eight [cost checks](../development/site-build-52.md)
  still fail. Hosted browsers did not run.
- **#70** — Use the [test plan](../store/test-plan.md) with #115 for
  physical devices, native zoom and assistive technology. The updated
  map-to-views test passed twice in each of the three desktop engines.

The [release pilot](../architecture/decisions/0023-static-release-candidate.md)
prepares evidence only. Keep the public catalog synthetic and purchases
disabled. No new deployment, release or commerce action occurred.

## Batch 0 · website and store · 2026-12-29

Use this repository for all public website and shop work. The prior Store
[redirect](https://github.com/egohygiene/store/pull/38) merged. The [handoff](../migration/store-retirement/README.md)
on `docs/store-retirement-100` preserves its source, public records and MIT
notice. All [16 issues](../migration/store-retirement/backlog.md) have a website
destination or retained research entry. Private creative work stays private.
See [#100](https://github.com/egohygiene/egohygiene.io/issues/100) for the final
archive operation and [#193](https://github.com/egohygiene/egohygiene.io/issues/193)
for unresolved checks. Do not delete the source. Historical work queues below
are superseded by [the roadmap](../roadmaps/store-launch.md).

Next engineering batch is #29, #52, #163 and #34. #191 and #192 have merged.
Hosted validation and size findings remain open. No deployment or sale was
authorized by the repository handoff.

## Local hosting rehearsal · 2026-12-26 · #21 / #89 A / #96 A

[Draft #192](https://github.com/egohygiene/egohygiene.io/pull/192) on
`feat/host-rehearsal-96` is independent of #191. Preserve both histories.
[Runbook](../development/host-rehearsal.md) · [ADR 0022](../architecture/decisions/0022-static-host-rehearsal.md).
Local Workers HTTP passes 770 requests on 45 pages. Overall result fails the
same eight size limits. No public stage, purchase routes, provider changes or
DNS actions. Do not infer hosted CI from local results. Next: resolve cost
findings and confirm domain control, access protection and a rollback target
before a private rehearsal. Public construction mode (#97) remains separate.

## Storefront handoff: draft variants — 2026-12-25

[Merged #191](https://github.com/egohygiene/egohygiene.io/pull/191) on
`feat/studio-variants-163` covers [#163](https://github.com/egohygiene/egohygiene.io/issues/163)
at `ed29c8ea13415754132867657840762543cd8f03`, based on main `606a6b5`.
[Try the fictional tee](../roadmaps/private-merch-studio.md#review-sizes-and-colors-163):
save proposed sizes/colors and an artwork key, correct duplicate rows, reload,
then preview. Existing three-field drafts still work. See
[ADR 0021](../architecture/decisions/0021-studio-draft-variants.md) and
[the dated receipt](provenance.md#storefront-draft-variants--2026-12-25).
Local checks and focused Chromium journeys passed. Eight aggregate size
findings remain. Hosted CI stopped at formatting in two unchanged files;
dependency review was unsupported and CodeQL passed on the implementation
commit. Refresh PR checks for the current head.

Keep #162 real authentication/storage and #185 engineering
acceptance separate. A private owner review can start with **one physical
item**. Only after selection and approval use the [#116 packet](../store/first-product-packet-116.md)
for exact public-safe copy, imagery, credit, placement and any explicit work
link. No item was selected for sale, no catalog product added, no purchase
route enabled and no deployment performed. #115 retains owner facts and native
review; #38/#39 own real checkout qualification and launch. The organization
roadmap checkpoint below is independent.

## Repository roadmap canary checkpoint — 2026-12-13

The [bounded canary guide](../development/intelligence-repository-roadmap-canary.md)
and [receipt](../development/reviews/repository-roadmap-canary-2026-12-13.json)
record functional source `c8a8667b9a2b8e9b6c302c585c1555201b9ebc28`. The existing
native repository roadmap renderer is reachable through shareable
`/roadmap/?view=repositories` with a native static/no-JavaScript disclosure.
Exact six-step Hygiene source order/hrefs, seven Chromium groups, app compilation,
39-route closed export and private/malformed input isolation pass locally.
The upgraded actual provider source aec67dc6 and native six-fleet72aa9bbc also
pass the same seven browser groups and a fresh39route export; the current receipt
retains exact new source/artifact/clock evidence. Actual fleet run49046266555/artifact16646774619 now reproduces those exact bytes
and is selected with independent Observatory artifact16647381113. Old review
selectors retain their original86400-second stale policy. Hosted website
export/intake/recovery/publication and live acceptance remain separate.
The declared legacy `/roadmap/hygiene/` is explicitly undeployed; #30 remains
open for route-owner reconciliation. Native Hygiene publication keeps ADR47's
actual gate. Existing store/provider/size acceptance remains separately owned.

## Hosted organization roadmap v2 — 2026-12-13

The [versioned delivery guide](../development/intelligence-hosted-roadmap-v2.md)
records functional source `249c66635c1a48e08261d8c25bea6368fe24dadc`: existing
manual selector/export now accepts explicit standalone roadmap v2 and emits a
separate bound v2 receipt while preserving v1 and the original three clocks.
Nineteen focused Python tests, three genuine native tests and actual populated/
absent v2 plus v1 exports pass. Native-denied and stale transport remain explicit.
Actual retained roadmap acquisition, coherent Relay/organization intake, complete
predecessor recovery and publication remain the next delivery chain. The earlier
PR183/188 integration is merged at base `b70c713434b9138cec68369dbeb36815931c632e`;
older pending-merge statements below are historical. Repository #30 is a separate
central-mode source/route canary; Hygiene's native custom host remains held by
its actual human ADR disposition. Store/provider/size acceptance stays separate.

## Organization roadmap merge repair — 2026-12-12

[PR #183](https://github.com/egohygiene/egohygiene.io/pull/183) remains open/draft
at `94c94b9dc1dbfd693d85e01218f21cf376ad5e1c`. Local merge
`51b175fa85c6fa514858cac28928b184ad1b3ab2` joins that head with actual main
`935ee11ed6480b1a8bce8a161b479c15725dc86d`, preserving merged store #169/#170/
#186/#187. The single export-script conflict retains optional roadmap v2 and main's
shared validation, HTML escaping and app-owned Vite instance; hosted v1 gates and
owner pins are unchanged. [The bounded merge receipt](../development/reviews/organization-roadmap-29-merge-2026-12-12.json)
records three passing genuine native tests, fresh selected/absent v2 and v1
exports (53 files/39 routes each), all159 inventory hashes, four closed schemas,
legacy descriptor/clock equality and actual denial controls without output.
Browser and broad CI were not repeated. Root owns push/merge; separate open store
#188 and Observatory #38 remain outside this repair. Existing hosted v2 adoption,
publication and human source review remain open.

## Standalone organization roadmap consumer — review checkpoint

The [bounded consumer guide](../development/intelligence-organization-roadmap-readmodel.md)
and [receipt](../development/reviews/organization-roadmap-29-2026-12-10.json)
record the new overview and `/roadmap/` presentation for organization issue #29.
Functional UI79e9619 and pin-only431717b admit the public native F3 model through
optional, closed export v2. The actual local model has five proposed/blocked/optional
initiatives, three stale matched contributions,18 missing references and null human
reviews. Three older module bytes/clocks stay unchanged; aggregate05:37:36Z is the
separate new roadmap clock. Three focused tests, app types, locale validation,
real v2/v1/absent exports, strict schema controls and nine bounded browser groups
pass. F3 is byte-equivalent to the browser-tested UI except the owner revision and
asset filename. No new hosted selection, downstream intake or public delivery is
claimed; those existing v1 consumers are the next explicit integration gate.
The containing documentation revision/PR remains null at checkpoint time.

## Authored roadmap Timeline published — 2026-12-10T04:14:22Z

[The live dashboard](https://egohygiene.github.io/.github/intelligence/) now leads
with Timeline, eight pinned public ROADMAP excerpts and40 curated phases, plus
Roadmap Focus, Status Overview, linked source-goal milestones and a boxed quote.
[UI PR #181](https://github.com/egohygiene/egohygiene.io/pull/181) merged at
`7045901c9ef3836448c03ce179eff1007be27958` and issue #180 closed;
[organization PR #94](https://github.com/egohygiene/.github/pull/94) merged at
`21a5c3aed294ca93b6320d78969ca1872528e7f1`. Actual export48468030218,
review48468412128, prepare48468909715 and fresh manual publish48469920422/1
succeeded; publication `841bdc6d0c0ab576a33923e9aa65bc3d8d2eae279b924009ad504eb259c9de9c`
is live. Native53-file TLS receipt at04:11:33Z and five public browser groups pass:
1536/390 layouts, labels/cards, filter/history/context/search/graph, light/noJS and
three native Work returns, with stable assets and no browser/request errors.
Independent58-file handoff/54-site joins,53 official tar payloads, complete
90-day prior753 recovery (retained before deployment) and current52 producer
HTTP contents plus841 manifest pass; empty .nojekyll remains local control only. First publish48469191700 remains failed during metadata lookup before
Pages creation; all originals/partial recovery proof are preserved, causeunknown,
and later success is not a diagnosis. Curated states (11 complete/5 active/5 ready/
15 planned/4 blocked) describe historical authored intent, not current Core/health,
provider milestones or schedule. Original model/navigation clocks remain unchanged.
No restore, fresh collection, human ratification or broad acceptance is inferred.

## Authored roadmap timeline source — 2026-12-10T03:52:15Z

[Issue #180](https://github.com/egohygiene/egohygiene.io/issues/180) and the
[source guide](../development/intelligence-roadmap-timeline.md) bind functional
`4f3a8e89776dddac12b27bfb211668d57c59263b` above freshly verified main
`6248116a6415075fa678f5c0457d487884a5ff6c`. Timeline is the default tab, with 40 curated
phases from eight immutable public ROADMAP sources, equal-width ordinal bars,
Roadmap Focus, Status Overview, source-goal milestones and a boxed quote. Authored
states and historical notes remain distinct from retained Core evidence; no
calendar schedule, current issue state or health percentage is invented. The
prior summary/Now content remains in Coverage & sources. Clean local export
passes at 53 files/39 routes, manifest `9cdde38265a4c31dc764783fcf417772223bd0266610135f646baf1ccac2436e`;
focused component/transitive types pass. The first SSR build failed on a
string translation count; numeric count correction is in 69e534b and the separate
second clean build passes. Its browser review found literal placeholders from
single-brace translation tokens. Final4f3 corrects double-brace interpolation and
compact card/quote layout; the separate clean third export passes. Earlier02
interaction checks pass nine scenarios with the visible defect explicit; focused final03 labels/layout/SSR/no-JavaScript checks pass at 1536px
Dark/Light and 390px Dark, with one panel/four cards, no overflow/errors; exact
native97 closed-CLI intake also passes with receipt `6e737d83868115705ad8191c6bae57c238322dff869f8cf4e746618b4e3a076c`,
53 files/39 routes, original clocks and deployment unauthorized;
the actual hosted/published successor remains separate. Original model/navigation clocks and the live 753b outcome
below remain unchanged. Root next integrates qualified source and uses the
existing export/review/organization-source/Pages pipeline with actual receipts.

## Organization workspace UI published — 2026-12-10T03:19:26Z

[The dashboard](https://egohygiene.github.io/.github/intelligence/) now has the
sidebar, mountain overview and five focused tabs. [UI PR #178](https://github.com/egohygiene/egohygiene.io/pull/178)
merged at `3841e82ddc967c1357694d652ad7b442847e0b92` and issue #177 closed;
[organization PR #92](https://github.com/egohygiene/.github/pull/92) merged at
`81825ebb640e16f8c5f9539fc318c78ea8c88fe0`. Actual export48461416011,
review48461935284, prepare48462474680 and publish48462916233/1 succeeded.
Publication `753bcbd99aec2ffe88086d402d9ff6a77e41353dafebeaaa25212e0b5996197e`
retains 53 producer files/39 routes and original evidence clocks. Actual TLS
browser checks pass seven groups across desktop/mobile, tabs/search/sidebar/graph,
themes, nine native repository returns and no-JavaScript access; the native
53-file live receipt at03:16:01Z passes. Official tar payload equals the validated
site, with the empty control marker separate; independent current content matches
at03:19:15Z. Independent90-day prior recovery qualification passes: artifact16363115641
authenticates all54 predecessor site bytes and was retained before packaging/deploy,
with expiry2027-03-10T03:15:17Z. No restore or fresh full prior-site HTTP proof is
claimed. This successor changes documentation only; no
rebuild, fresh collection, stable release, human ratification or broad parent
closure is inferred. Earlier pending-source/publication entries remain dated history.

## Organization Intelligence workspace UI — 2026-12-10T02:58:47Z

[Issue #177](https://github.com/egohygiene/egohygiene.io/issues/177) and the
[source handoff](../development/intelligence-workspace-ui.md) track functional
`f774f0e4f9ed4c611b042a5e35c5342db6d5e83e` on
`feat/intelligence-dashboard-ui-20261210`, based on freshly verified main
`69f22441b585c554dd6482f619fb3f67e540d974`. The sidebar, mountain overview,
five tabs and folded endpoint provenance reorganize existing evidence. Shared
website Card/theme packages are reused; Holon migration is separate. The local
initial189a export passed with 53 files/39 routes and original model clocks.
Initial browser review found Work/Compare alias destinations; final source fixes
canonical links and retained alias routing. Final export/browser and native
intake compatibility checks remain pending. No UI PR or
hosted successor exists at this checkpoint. Root next finishes review, integrates
source and qualifies the existing export/review/Pages chain before returning the
published link. Prior publication and dated evidence below remain unchanged.

## Three-consumer selection source — 2026-12-09

[The dated selection](../../contracts/organization-intelligence/export/selections/canonical-main-enriched-2026-12-09.json) binds actual successful fleet48292764330/1 (three consumers, six null contexts) and its exact three-publication map. [Qualification](../development/reviews/intelligence-three-consumer-selection/verification.json) at functional `e5a79b36996886c5166e20935e913b3b2696e56d` records three available dashboard publications/54 emitted URLs, partial Core, unchanged Audit/Sanity clocks and human states, clean local53-file/39-route export and independent native97 intake. Identity11:11:34Z is a distinct original hosted route-verification event, not a rounded later probe. Public draft [PR #176](https://github.com/egohygiene/egohygiene.io/pull/176) contains qualified F2. Main remains `25be364f96b8f175cabc1817598fd857ef246f3d` at source inspection; actual hosted export/companion and organization replacement follow reviewed integration. December8 evidence stays immutable; broad parent acceptance remains open.

## Fresh enriched model selection — 2026-12-08

[The enriched selection](../../contracts/organization-intelligence/export/selections/canonical-main-enriched-2026-12-08.json) adds actual fresh Audit/Sanity canary48077296449 to unchanged good Core and publication inputs. [Native/frontend admission](../development/reviews/intelligence-enriched-main-selection/verification.json) passes all3 models with original clocks and nonnull presentation identities. The prior Core-only selection and hosted proof remain dated and unchanged; enriched hosted export/companion and live publication are next. Review availability does not ratify architecture or establish a clean audit.

## Canonical-main fleet selection source — 2026-12-08

[The selected main-fleet input](../../contracts/organization-intelligence/export/selections/canonical-main-fleet-2026-12-08.json) and [source verification](../development/reviews/intelligence-canonical-main-selection/verification.json) bind actual Relay48072047943/1 artifact16172267538 through the unchanged website model-export boundary. Native replay yields partial Core with1 actual Relay row and original13:34:35Z fleet clock; Audit/Sanity remain unselected under the existing age policy. Hosted export, companion receipt and new live publication remain the next separately verified steps. Prior dated source/publication records below are preserved.

## Connected Intelligence checkpoint — 2026-12-08T05:05:35Z

[Connected handoff](../development/intelligence-connected-batch.md) / [verification](../development/reviews/intelligence-connected-batch/verification.json) bind functional `3e533ad9f2a8221ff0ba9db9b67f86095899464d` and exact export `6ff6f23ae683bfee02801b575e654c8763b26854eb5747a8a2655660b25cc6f7`. Current public30 directory and safe context/return navigation coexist with 1 genuine native Core row(s); Audit/Sanity remain unavailable under unchanged age policy. The genuine normalized provider seed feeds a genuine ordinary retained fleet artifact; website export remains local review. Canonical-main/live/release/recovery acceptance remains separate.

## Visual overview and browser identity source handoff — 2026-12-07 America/New_York

The [visual/identity guide](../development/intelligence-visual-identity.md) and
[bounded verification](../development/reviews/intelligence-visual-identity/verification.json)
record functional source `04dad54b3b8eb4a694a26b6e7f2b2e72b7f97ead` above merged
base `b84540e7d04702a33c18aa7ca8fc85ef801f6747`. The overview now leads with
honest state/roster/Core charts and an open bounded relationship map. Approved
Ego Hygiene icon/touch/manifest resources are sealed into every initial head.
The actual local export has 53 files/39 routes, manifest `3e48f0fb…`; 20 feature
units,3 pack-helper cases,11 browser groups/nine layouts, four theme viewports
and independent native intake pass. The final 390px RTL/200% case passes; sampled
matrix-label contrast is 15.59 light/14.45 dark. No page/console/request errors
were observed in the bounded replay.

This source change is ready for review. At the03:00:43Z provider observation no
PR existed for this branch; website #27 stays open and store #169/#170 remain separate.
Earlier #171 is incorporated in the base; its older44-file qualification and
November live publication retain their exact subjects. The live organization
selection remains unchanged. Genuine retained-model acquisition/export/receipt,
reviewed receiver adoption, publication/recovery and full AT/device/performance
acceptance remain open. Public 30 inventory, historical 28 directory, native Core 2
and singleton Audit/Sanity scope keep their original clocks. Root CONTINUITY.md
owns the compact next action; prior dated entries below are historical.

## Actual public-fleet source handoff — 2026-12-07 America/New_York

Draft [#171](https://github.com/egohygiene/egohygiene.io/pull/171) remains open. Exact-head 31e CI stops at formatting: one new receipt is corrected in this metadata-only follow-up, while 14 byte-identical baseline paths remain untouched. Dependency review remains unsupported by repository configuration; CodeQL/analyze passed. No rerun, settings or gate change occurred; new-head CI is not assessed.

The [bounded source qualification](../development/intelligence-public-fleet-source-handoff.md)
now connects real Core with exact retained Audit/Sanity through existing export
and `.github` native static/public admission. Producer a40fa42/manifest c1ec2ce
retains44 files/39 routes. Core has two observed rows; current inventory 30,
historical directory 28 and singleton review scope remain distinct. Actual
custom-domain publication is preserved as an unselected sidecar because the
selected receiver profile denies its custom/query links. No provider receipt,
dispatch, deployment or hosting move is claimed. Read root CONTINUITY.md for
review-ready source and remaining acceptance; the separate store queue below
retains its original owners and state.
## Storefront collection and gallery motion — 2026-11-22

Review [#169](https://github.com/egohygiene/egohygiene.io/pull/169) for #160,
then [the stacked gallery draft #170](https://github.com/egohygiene/egohygiene.io/pull/170)
for #161. The Static Bloom collection's mug card uses the native artwork
transition and puts keyboard focus on the product heading. The gallery adds a
short CSS image reveal and a checked thumbnail with a reduced-motion fallback.
These drafts use the existing catalog and theme.

The [provenance ledger](provenance.md#storefront-motion-review--2026-11-22)
records the exact code and local desktop/mobile, preference, and public-build
evidence. Review the drafts in order before the remaining work under
[the storefront queue](../roadmaps/private-merch-studio.md#next-issue-order--november-22-2026).

## Storefront integration and follow-up queue — 2026-11-22

The approved integration order is #149 → #150 → #151, then #155 → #156 → #157
→ #158 → #159. The first stack preserves the live Intelligence handoff while
adding the local Playground guard and private knowledge and blog/feed foundations.
The second integrates the local merch studio. Review output from the combined
source `4b5480f8cb76407e8f5c76577d9c261e69862dfb` is in the
[provenance ledger](provenance.md#combined-storefront-integration--2026-11-22).

The [next issue order](../roadmaps/private-merch-studio.md#next-issue-order--november-22-2026)
starts with #160 and #161 under #63, then private owner access/durable drafts
#162 and variant authoring #163. #164/#165 are optional visual experiments.
#166–#168 have explicit offline, shared-state and runtime triggers. Local studio
review uses `node scripts/store-environment.mjs studio`. Hosted validation
continues under #29. The existing real pilot and publication queues retain
their decision and rollout owners.

## Private merch studio draft review — 2026-11-21

The [private merch studio roadmap](../roadmaps/private-merch-studio.md) advances
five open storefront issues with separate drafts: [access and roadmap #155](https://github.com/egohygiene/egohygiene.io/pull/155),
[draft repository #156](https://github.com/egohygiene/egohygiene.io/pull/156),
[editor #157](https://github.com/egohygiene/egohygiene.io/pull/157),
[product preview #158](https://github.com/egohygiene/egohygiene.io/pull/158),
and [qualification #159](https://github.com/egohygiene/egohygiene.io/pull/159).
Review in that order.
Start the last branch with `node scripts/store-environment.mjs studio` and try
the fictional product journey at `http://127.0.0.1:5173/store/studio`.

The exact qualification source `bf60a70ea5cb0a94dafabde26cfae4fb7ee19058`
passed the focused browser, catalog and artifact checks in the
[provenance ledger](provenance.md). The demo session resets on reload; draft
data stays in the local browser profile. A real hosted owner session and draft
backend, the upstream catalog chain, real-product selection, and broader
#37 qualification are later work.

## Current: compact organization UI and directory delivered — 2026-11-14

The [live organization dashboard](https://egohygiene.github.io/.github/intelligence/)
now serves accepted website source `d5730066cf8645a927efcd6ff4f2170627bf4443`
(UI #152 and directory #153). Actual hosted export `43637285216/1`, native
organization review `43637764378/1` and publisher `43639599345/1` succeeded;
organization publisher source is `5f02bfd6353b764513ef57a41bcf79db0f3c2e72`.
[Actual live closeout](https://github.com/egohygiene/.github/pull/70) retains
publication `0fcf249a88e1b34fd111eed9155c8051ea6476a0f30cd980ba53b61734d58d15`,
all 44 unchanged producer files, complete previous4814 recovery and canonical
browser review. Eleven focused browser groups and 19 exact served HTML bodies
pass, including narrow/keyboard/disclosure/theme/no-JavaScript navigation.
No new export or deployment is needed for this documentation checkpoint.

The 28-row navigation roster remains separate from unavailable Core and the
one-target Audit/Sanity models. Two dated records stay dated; three custom-domain
declarations are text with unknown publication and 23 dashboards stay unknown.
Original model/evaluation clocks, partial/unreviewed/human-unavailable states and
two baseline tooling Vite type errors remain unchanged. Broad website #27 and
organization #27/#41/#42 stay open. [CONTINUITY.md](../../CONTINUITY.md) owns the
next checkpoint; older pending-delivery entries below are historical.

## Current: independent repository navigation ready for review — 2026-11-14

The [directory consumer](../development/intelligence-independent-directory.md)
pins accepted organization source `834d7fd5` and exact payload `d2943598`.
Navigation has 28 reviewed public rows, independently of unavailable Core and
the unchanged one-target Audit/Sanity models. Two dated GitHub Pages records are
clickable; three custom-domain declarations are literal text with unknown
publication, and 23 dashboard destinations remain unknown. Twenty UI cases,
eight admission controls, ten local browser groups and unchanged native intake
pass at functional `b105681`. Source review precedes one combined UI/directory
hosted export and publication. The two baseline tooling Vite type errors remain
explicit. [CONTINUITY.md](../../CONTINUITY.md) owns the current handoff.

## Current: compact Intelligence overview ready for source review — 2026-11-14

The [bounded website #27 / org #27 presentation](../development/intelligence-compact-overview.md)
leads with available review views, compacts unavailable Now/directory rows,
groups endpoints and makes graph/scope/publication details opt-in. Functional
`1576e48efc503244315dfd052a7299873b484e62` has 16 focused passing cases and an actual
sealed retained-input export/native intake/eight-group local browser review.
Source clocks, partial/human states and unavailable Core remain unchanged.
The missing directory stays explicit under organization #42. No new export was
published; source review and the separately reviewed directory seam precede one
combined publication. [CONTINUITY.md](../../CONTINUITY.md) owns this handoff.
The completed selected-ten foundation packet is on organization main; its nine
closed selected issues supersede the stale next-issue list in the dated theme
checkpoint below. Hygiene #76 and broader organization acceptance remain open.


## Blog/feed foundation checkpoint — 2026-11-13

[Issue11 foundation](../development/blog-feed-foundation-11.md) adds schema-owned article and RSS2/Atom projections over explicit reviewed source and clock. Ten focused blog groups plus nine knowledge/private-playground groups pass; content/schema/app types and the normal45-route build pass. Synthetic fixtures never enter public output. No posts, routes, public feeds, editorial approval or deployment activated.

## Knowledge/query foundation checkpoint — 2026-11-13

[Issue23 foundation](../development/knowledge-boundary-23.md) adds strict schema-owned records, immutable framework-neutral queries and an empty website consumer; synthetic content requires opt-in. Five focused/isolated-consumer tests, package/app types, boundaries and45-route build pass. Legacy intake, real data/routes and publication remain open.

## Private playground exposure checkpoint — 2026-11-13

[Issue25 repair](../development/playground-exposure-25.md) implements loopback/crawler policy and a fail-closed public build module boundary. Actual Vite import/HTTP checks and the normal45-route build pass; broader experiment lifecycle and retained compiler/engineering gates stay open. No deployment or hosted run occurred.

## Current: Intelligence appearance delivered — 2026-11-13

[Website #146](https://github.com/egohygiene/egohygiene.io/issues/146) is completed
and closed. [PR #147](https://github.com/egohygiene/egohygiene.io/pull/147) merged
at `d8f9a7c706ef4cc477b0cf7201dd6c9f128d985a`, the actual exported/published
website source. Export `43371316736/1`, native intake `43371630627/1` and Pages
publication `43372599165/1` succeeded; organization publisher source is
`c6ea728ebc68eef1c22418319e34fbe54d82caa9`. The [live dashboard](https://egohygiene.github.io/.github/intelligence/)
passes focused canonical HTTPS theme/browser and byte verification; its
[canonical proof](https://github.com/egohygiene/.github/blob/main/docs/reviews/2026-11-13-organization-live-publication.json)
retains exact artifacts and captured prior-site recovery. This documentation
closeout is not an additional export/deployment. Original model/evaluation clocks
and partial/human states stay unchanged. Parent #41 and the five foundation
gates remain open; [CONTINUITY.md](../../CONTINUITY.md) owns the current handoff.

## Current: organization Audit and Sanity inputs — 2026-11-13

Website main `d6f4a452f265ba78ecc88623613e9797a8ca2700` contains the graph repair.
The [new actual selection](../development/intelligence-organization-sweep-selection.md)
binds organization run `43358630670/1` and both review domains at their original
model clock. Local loader, 39-route sealed export and native intake pass, with
all eight Sanity concern summaries and honest partial/unreviewed states. Actual
hosted export/companion/intake remain next; Core stays unavailable and one fleet
row is not 28 rows. [CONTINUITY.md](../../CONTINUITY.md) owns the current handoff.

## Current: graph pointer and mobile browser repair — 2026-11-13

Actual retained-artifact Chromium replay found first-click SVG link selection
moving the camera before activation and an intrinsic-width mobile selector.
Functional `6753eb1b731746d27e6f8c94466c721313196344` preserves native pointer/touch
activation while retaining keyboard selection/recentering and bounds the selector.
Three real-browser journeys pass at clean source; exact old TSX and old CSS
independently fail the relevant regressions. Read the
[repair and evidence](../development/intelligence-graph-browser.md) and root
[checkpoint](../../CONTINUITY.md). Original producer bytes/receipts stay unchanged;
a fresh export and canonical live proof remain separate. The small existing
Audits mobile overflow and broader acceptance are not declared fixed.

## Current: private GitHub CLI state — 2026-11-13

Diagnostic run `43337872934/1` observed a clean valid-HEAD checkout followed by
only untracked `.local/state/gh/device-id` after acquisition. The child now uses
`XDG_STATE_HOME` beneath its existing private capture workspace, preserving
HOME, fixed GET/admission/failure boundaries and the unchanged source guard.
The actual-child regression passes fixed and fails pre-fix. The repaired hosted
retry and admitted audit/export/intake evidence remain pending; see the
[checkpoint](../../CONTINUITY.md) and [canary guide](../development/intelligence-real-audit-canary.md).

## Current: hosted source-identity observation — 2026-11-13

Website #141 merged at `0847371698710df35d79190e32154be96c72858e`. Actual hosted
run `43335344355/1` completed the acquisition step, exact Node/pnpm setup and
frozen ignore-scripts installation, then failed the existing combined HEAD and
clean-source check. No export or companion artifact was uploaded. The next
selected retry logs bounded source identity/status metadata after checkout,
acquisition and installation, plus after export failure. Hosted model admission
and the failing path/cause remain unverified.
[Current checkpoint](../../CONTINUITY.md) and the
[canary guide](../development/intelligence-real-audit-canary.md) distinguish
historical local proof from incomplete hosted export/intake. Publisher and
legacy-host gates remain; prior handoffs below preserve their observation dates.

## Current: real audit evidence membership — 2026-11-13

Website #140 merged at `eed5070382e36c0f29e71519c8df476d8c131ca2` after
Relay #181. The first actual audit export exposed unsupported owner-schema
`contains`; the bounded repair enforces observed and observed-policy membership
without changing pins or relaxing admission. Four focused tests, actual input
and resealed-negative probes, and a clean local real-model export passed at
`e79b250d88e62aa2cd4880972b4bd91d4b48b201`.

The [canary receipt and selection](../development/intelligence-real-audit-canary.md)
record actual organization run `43333273329`, model artifact `13996296082`, the
original frame and local export outcome. [CONTINUITY.md](../../CONTINUITY.md)
owns the bounded current handoff. Next: land the reviewed repair/selection and
execute the existing manual website producer and `.github` consumer with real
provider IDs. No live Pages, hosting cutover, broad CI/browser or human
ratification is selected. Earlier website/store records remain dated evidence.

## Current: retained-model producer integration — 2026-11-12

The user accepted the five Repository Intelligence source integrations and one
real report → repository artifact → sealed organization export → `.github`
review artifact canary. Website [PR #140](https://github.com/egohygiene/egohygiene.io/pull/140)
retains functional source `f1388a38eeef5986a33febc8c2b1224dc5227d47`, originally
reviewed at `159a836e1be0f65596b3139b23b9df7414c8bb92`, on current main
`c35932b77fe3623cad19f1f1b890e51ec16f38a8`. Relay #181 is provider-verified merged at
`12d3a0823c8c8f885dea4acf482160fd726325e2` before this source integration. The exact reviewed helper/schema capsule remains
pinned to Relay `5d27be5ce1599df883e31f14cd894eb18622c18c`.

Use [CONTINUITY.md](../../CONTINUITY.md) for the bounded source checkpoint and
[the producer guide](../development/intelligence-model-artifact-selection.md)
for the existing manual workflow and exact input/artifact bindings. Focused
tests/builds needed by the selected canary are authorized; its actual provider
IDs, clocks, digests and outcome belong to the resulting evidence. This source
integration has not run or claimed that canary. Broad CI, browser, deployment,
live Pages and end-to-end acceptance remain deferred. Existing production/store
publishers, legacy host/canonical paths, strict gates and human holds remain.
Earlier website/store handoffs below keep their original dates and evidence.

## Parallel draft: portable organization Intelligence export — 2026-11-10

The [producer interface](../development/intelligence-portable-export.md) and proposed
[ADR0017](../architecture/decisions/0017-portable-intelligence-export.md) prepare
the existing Intelligence components/models as an isolated, sealed review artifact
for the separately proposed `.github` home. Functional source `54e0b6e` and manual
ordinary-artifact workflow `ae00128` are reconciled with observed main
`599dd884ef30f72642563160f4c52352615f539a`; the concurrent business/store/readiness
changes and existing production build, origins, gates and workflows are preserved.
Only static source/schema/TypeScript/YAML inspection and independent source peer
review ran. No export build, app/helper execution, tests, CI, dispatch, transport,
Pages/DNS operation or publication is claimed. Root retains draft/continuity
coordination; actual base-path/hydration/resource qualification and the hosting,
Hygiene compatibility/catalog and human approval gates remain separate.

## Current: all open project drafts merged; ordered readiness roadmap — 2026-11-10

Website #134, #136 and #137 are merged in order, ending at runtime main `785aec3099b196cebe1e5d801297cb49258edc64`. Every merge tree equals its reviewed head and preserves the expected parents; [receipt](../development/reviews/readiness-merge-2026-11-10/merges.json). Store has no open PR. #53 closes completed after its final local manager fix; #91 and research #135 remain completed. #116 A's creation packet is merged, while B/C and the actual pilot remain open.

[Current ordered readiness roadmap](../roadmaps/product-readiness-2026-11-10.md) separates independent engineering, one owner/creative session and the final verification/handoff. Fifteen foundation issues remain: #29/#34/#36/#37/#49/#52/#59/#61/#69/#70/#88/#90/#92/#115/#116. #34 still has agent-owned private exporter/crosswalk/receipt integration and genuine upstream synthetic-chain proof; do not reclassify that as missing access/manual work. #115/#116 keep actual identity/adoption/rights/creative/native choices. Publication remains milestone2 with six issues under #31, after readiness.

The merged runtime is exactly reviewed #137 `f201e4b`; clean functional source `c956782` passes 15 non-browser steps (175 catalog/115 tooling/363 units/all compiler profiles/45 raw pages), then eight strict artifact findings fail. Hosted final reviewed head has CodeQL success, CI failure at those8/skipped browsers, and unsupported dependency review. Source-bound browser/Docker evidence is retained without claiming fresh execution from this merge. Both license alternatives and the measured budget patch remain inactive; no workflow, gate, provider, private record or deployment action changed.

## Current: public relationship boundary verified; creation packet ready — 2026-11-10

[Draft #137](https://github.com/egohygiene/egohygiene.io/pull/137) stacks on #136/#134. [Exact C evidence](../store/reviews/relationship-boundary-34/verification.json) at clean `c956782` passes 15 non-browser steps: 175 catalog (23 new reference/listing/Vite projection tests), 115 tooling, 363 units, all compiler/boundary profiles and 45 raw pages. Overall Task fails the unchanged eight strict sizes (201/inner1); all64 normal hashes equal the prior batch. Hosted CodeQL succeeds; CI reaches those8/skips browsers and dependency review repeats unsupported graph configuration.

[#116 A packet](../store/first-product-packet-116.md) supplies the matching45-route copy/asset matrix, valid all-draft/non-purchasable configuration and blank restricted provider worksheet outside public Git. A is prepared; B/C require the real pilot and acceptance. #34 remains open for agent-owned private exporter/crosswalk/receipt proposals and a genuine upstream-valid synthetic chain; private contract read access exists, and this work is not assigned to Alan as a manual blocker. Canonical adoption, real mappings/creative/rights/native choices remain #115/#116 B; actual activation/publication stays milestone2. No new browser/Docker/provider/native pass, real data import/migration, active-limit change or external operation is claimed.

## Current: optional references and creation packet implemented — 2026-11-10

[Batch delivery](../store/relationship-boundary-34.md) implements lazy schema factories, design/product work selectors, strict optional Node/Vite references and a website-only listing-evidence summary. Prepared/approved/observed/withdrawn/unknown/stale remain distinct; actual private receipt adoption/exporter still needs its owning contract. [#116 A packet](../store/first-product-packet-116.md) supplies 45-route copy/asset inventory, schema-valid draft configuration and a blank private worksheet copy outside public Git. Preliminary 23 contracts/affected types pass; default normal output is byte-identical across 64 files. Clean-source C checks follow. #34/#116 remain open for actual cross-owner/pilot acceptance; #115 manual and milestone-2 publication remain separate.

## Current: relationship contracts and creation packet selected — 2026-11-10

User authorized the next batch: #34 synthetic references/publication-evidence boundary and #116 A. [A contract](../store/relationship-boundary-34.md) starts at #136 `1fab310`, preserving #134/#136 as drafts and current main. Existing private contract/draft interfaces are readable; actual private records, crosswalks and receipts remain private. Canonical adoption, real pilot/exporter and publication are not selected. Save a focused draft before B, then verify exact source and prepare one owner packet.

## Current: research delivered and next independent work — 2026-11-10

[Draft #134](https://github.com/egohygiene/egohygiene.io/pull/134) contains local Storybook manager repair (five actual Chromium cases pass) and hash-bound costs preserving eight strict findings. #91 is now closed on its bounded rendering criteria; #53 is verified pending final repair integration. #52/#29 remain open. At exact #134 head `401845a`, hosted CodeQL succeeds; CI logs the same eight size failures/skips browsers, and dependency review repeats unsupported graph configuration. Prepared policy/graph-settings checks are consolidated in #115.

Research #135 is closed completed with its delivered [report](../research/maintainer-stack-2026-11-10.md) in [draft #136](https://github.com/egohygiene/egohygiene.io/pull/136), stacked on #134. It verifies current primary docs/npm channels and ranks changes by operator effort. Isolated TypeScript 7.0.2 passes app/tooling CLI checks (0.581/0.567 s versus 3.559/2.641 s for 5.9.3; single observations). Existing compiler-API boundary checks need side-by-side adoption; no tracked pin or workflow changed. Keep current React/Vite/static catalog, prepare #34/#116 A next, then bounded #52/#92 trials. Astro/Keystatic remain optional prototypes. Owner/native/creative approvals stay #115/#116 B, publication later. Directory CLI lookup failed; no provider shortlist/pricing/eligibility or service setup inferred.

## Current: cost/Storybook delivery — 2026-11-10

[Batch evidence](../development/qualification-costs-2026-11-10.md) records five actual component cases (including same-document manager) and unchanged normal public output. At clean `70cc124`, 15 non-browser steps/363 units/115 tooling pass before eight strict size findings. An inactive measured budget proposal and concrete dependency-graph settings/support packet are prepared for #115. No optimization, global qualification, new Docker/hosted/native pass, policy change or activation is claimed. #52/#29 retain open work; #91 rendering criteria can be reconciled using prior actual app/HTTP proof. Research follows this batch.

## Current: cost and Storybook batch selected — 2026-11-10

Base `dfff96a`; [contract](../development/qualification-costs-2026-11-10.md) selects #52/#29/#91 actual cost attribution and hosted diagnosis, then #53 manager/reference repair. Preserve strict ceilings and report source-specific results. Research issue/report follows this batch; #115/#116 remain separate.

## Current: merged batch and two independent paths — 2026-11-10

The approved runtime integration is merged at website `560f937` (ten PRs,
#105–#109/#117/#129–#132), plus store #36 at `e97ee72`. Every merge tree and parent
matches its prepared integration checkpoint. [Exact receipt](../development/reviews/merge-closeout-2026-11-10/merges.json)
preserves original heads and recoverable ancestry; no force push was used.
Completed #50/#51/#57/#60/#64/#65/#75 are closed; duplicates #113/#114 point to
#112/#111, and stale PR #73 is closed superseded without merging its old files.

[Current execution/manual map](../development/merge-closeout-2026-11-10.md) owns
the next queue. **#88 agent path:** #52/#29/#91 artifact costs and hosted
configuration, #53 manager/reference repair; then #34 synthetic contracts + #116 A
preparation and broader #36/#49/#61/#69/#92 acceptance audits. #70's remaining
automation and #37's shared evidence are agent work. **#115 owner path:** license/
font/source choices, factual copy/contact, native-device/AT/zoom/Mac checks and
eventual #116 B pilot approval. Completed Linux #57 does not stand in for the
remaining native walkthrough now tracked in #115/#37. Do not wait for creative
choices to prepare fixtures/templates or ask again for the completed PR approval.

Local qualification retains 363 units/114 tooling/152 catalog tests, all compiler
profiles, actual browser execution, 45 raw pages/768 container HTTP checks and
64 identical Docker/host artifact hashes. Overall Task profiles still fail eight
strict size findings; controlled original main has the same failing metrics.
Hosted source `68f17cf`: CodeQL success, CI fails eight artifact findings/skips
browsers, dependency review reports unsupported repository configuration.
Default-model rendering does not qualify real fleet evidence or upstream owners.

Live issue readback: 55 open, comprising 17 foundation, six publication and 32
outside either milestone. No license proposal, creative import, provider action,
repository retirement, deployment or spending occurred. Publication stays under
#31/milestone 2; original unmet criteria remain with their named owners.

## Current: authorized combined merge candidate qualified — 2026-11-10

Alan authorized the completed-draft merges and independent/manual issue paths.
Read [the integration and results](../development/merge-closeout-2026-11-10.md)
and [exact verification](../development/reviews/merge-closeout-2026-11-10/verification.json).
Current main `1605f32` and the storefront stack are integrated without losing
Intelligence routes, public contract pins or either context history. The candidate
on `integrate/sprint-closeout-2026-11-10` is ready for ordered fast-forward feature
branch updates and expected-head GitHub merges; final merge readbacks follow.

Full browser passes at `48ded05`; final source `56206ef` passes all 32 app-browser
cases and 15 non-browser stages (363 units/114 tooling/152 catalog tests and every
compiler profile). Docker `2a34c59` passes 768 HTTP checks over 45 pages, cleanup
and real context probes; all 64 artifact hashes match the final host build.
Eight strict size findings fail overall qualification and already exist in a
controlled build of main. No limit changed. #53 manager/reference and hosted
dependency-review gaps remain separate. Owner/manual work stays #115; #116 has
agent preparation before its creative review. Neither license proposal is applied.

Store #36 merged at `e97ee72` with the reviewed tree; #75 is closed completed.
Future duplicates #113/#114 are closed into #112/#111 with unique criteria kept.
Website #51/#50/#60/#64/#65 are evidence-backed closure candidates after the
approved integration. #34's newer relationship/publication extension stays open.

## Current: Public Intelligence fleet intake — 2026-11-09

Candidate `codex/intelligence-fleet-host` starts from merged main
`a6fc0a1af4b8be1bc1a8aafe27f74916e92732e3` (Intelligence-only #126).
Functional source `d5f30695ebae09b5d64ed7dd119f2baaf0e77084` adds the exact
manifest-bound fleet input and manual read-only ordinary-artifact refresh.
[Input/operator guide](../development/intelligence-fleet-artifact-intake.md)
records the reviewed plan, source clock, digest, expiry and partial-state boundary.
Both use merged reviewed Relay `981ddf4367c67fcd625e54321d95bab027f6c0f2`.

Repository Pages remain the primary destinations; this site is the fleet
overview. Superseded Intelligence drafts #118–#125 are closed; unrelated
#105–#109/#117 work and original branches are preserved. This candidate adds no
site publisher or schedule. Real run/artifact selections remain required.
Static source/syntax/metadata review only: tests, typechecks, builds, provider
and native execution, CI, browsers and publication remain deferred. Next is the
separate qualification pass with real retained artifacts; implementation is not
verified upload/deployment or organization sanity acceptance.

## Historical checkpoint: Intelligence-only merge candidate — 2026-11-09

The active local replacement is `codex/intelligence-site-mainline`, directly
based on main `89fc70440f9c3cf32d37a6da83c7a2b969efa97d`.
[Isolation/source checkpoint](../development/intelligence-mainline-isolation.md)
records the replayed #118–#126 Intelligence implementation and its boundaries.
The original stack included unrelated open #105–#109 and #117; those commits,
licensing decisions, store/dependency/CI/Docker work and closeout plan are excluded.
Original branches remain intact. Root owns replacement-PR/head selection and
merge coordination; no remote mutation has occurred at this checkpoint.

The central site remains a fleet overview linking to explicitly declared
repository Pages Intelligence; shared detailed rendering belongs to Relay.
Central endpoints remain optional fleet exploration. No live artifact/catalog
is connected. Main's store, dependencies, workflows, Docker and broad server
policy are unchanged. Only scoped Intelligence delivery routing is added.
The metadata import found during replay is corrected. Source peer review found
no further concrete blocker. Syntax/import/JSON/diff inspection is the only
validation scope; tests, typechecks, builds, CI, browser/Caddy/runtime and live
publication acceptance remain deferred. The notes below retain main's earlier
source checkpoints; their historical statuses do not describe this campaign.

## Current: overnight batch verified and ready for review — 2026-11-09

The [morning packet](../development/overnight-closeout-2026-11-09.md) indexes
lookup #129, reciprocal store #36, freshness #130, browser #131 and focused
[#132](https://github.com/egohygiene/egohygiene.io/pull/132), `fix/static-build-trust-57`.
Receipt checkpoint `24ad60a` is published. Earlier #105→#109/#117 remain unmerged.
Clean static B `2f61616310b47658742694c7a3938705807a0b36` passes actual Task/
Docker context exports, fresh Linux amd64 image, 26 raw pages and 388 Caddy 2.11.7
HTTP checks. Owned container cleanup passes and every one of the 45 artifact
hashes matches the independent host build. [Exact static/non-browser evidence](../development/static-build-trust-57.md)
retains image identity and all failures. Fifteen non-browser stages pass,
including complete compiler checks, 152 catalog/111 tooling/354 unit tests;
both Task profiles end with exit 201 (child 1) on three strict size findings.
The complete browser profile independently passes at `4ddc3d3`. Parent #131
hosted CodeQL passes; CI fails the size gate, dependency review fails repository
configuration and hosted browsers are skipped. No universal/combined-main pass.

Final GitHub readback reports #105 conflicts with newer main; later stacked
drafts remain mergeable against their current bases. An isolated integration and
fresh combined-tree qualification remain agent-owned work; published heads stay
preserved. Manual/platform/owner decisions stay batched in #115; #34 synthetic schema work
and the unprepared #116 creative/page packet remain next agent work. No issue is
closed, draft merged, license chosen, source retired or publication performed.

## Current: #70/#49 theme transition and actual browser pass — 2026-11-09

The [browser contract/repairs](../development/browser-closeout-70.md) starts from
#130 `1720b9e` on `fix/theme-transition-contrast-70`. Theme-switch colors now change
together while hover motion remains. Enlarged footer text wraps, and artwork
that failed before hydration recovers without waiting for another error event.
Seven focused artwork tests and app/browser types pass; core browser suites and
99 expanded/RTL cases pass at `d04dc61`. The remaining locale failure identified
two URLs executing the same test entry; `e80ca51` canonicalizes it and ten focused
locale/history journeys pass. Clean `4ddc3d3` now passes all 15 `pnpm ci:browser`
steps, with 31 application/118 production-store/six isolated-preview/four component
cases (overlapping profiles), 99 layouts, ten locale journeys, seven catalog
journeys and two intercepted handoffs. The
[source-bound receipt and captures](../development/reviews/browser-closeout-70/verification.json)
retain exact identity and limits. A separate manager probe fails on three blocked
Chakra reference requests; #53 manager-offline acceptance remains incomplete.
#57's real context probes passed; image proxy/trust handling is prepared separately. Manual/owner acceptance
remains #115; no deployment or real product activation.

## Current: #52 output ownership and production harness — 2026-11-09

Draft #129 and store #36 retain lookup/ownership closeout. The
[#52 contract/delivery](../development/qualification-freshness-52.md) records
source `e0f9b9b` on `fix/qualification-freshness-52`: per-build snapshots detect
later output mutation and the application browser profile serves production
artifacts. All 24 focused tooling and 26 actual site/docs browser cases pass;
tooling/browser TypeScript, scoped Biome and the direct fresh smoke runner pass.
One earlier named-command outer exit anomaly is retained in the receipt.
Historical interference cause, budgets and actual theme-transition contrast
failures remain open. Actual Docker context probes pass; image Corepack traffic
needs explicit managed-proxy/trust handling. No full/main/hosted pass is inferred.

## Current: overnight closeout batch selected — 2026-11-09

Alan authorized issue progress while asleep with a next-day sync. The
[batch specification](../development/overnight-closeout-2026-11-09.md) records A
for #51/#75 reconciliation, #52 freshness diagnostics, actual #57 Docker and #70
browser checks. Branch `fix/overnight-closeout-2026-11-09` starts from unmerged
#117 `a7e15c7b1543dcba01647ec8ff358aab5126c817`; main has advanced independently to
`1605f32` with Intelligence work, which remains separate and preserved.

Pinned task-local Node 24.21.0/pnpm 11.28.5 and frozen script-disabled installation
are available; baseline i18n is 40 passing tests. Current local Docker is available
and Playwright Chromium is installed; actual browser/container acceptance follows.
Storefront ownership PRs website #76/store #34 are both merged; stale store pointers
now have a focused [store draft #36](https://github.com/egohygiene/store/pull/36).
Source B `2b52ccc` adds eight React fallback regressions for #51; 48 focused i18n
tests, test types and scoped Biome pass. Native Storybook builds and Chromium
executes. Baseline `ci:browser` reaches 31 app tests: eight pass, 21 fail because
the production network guard is wired to Vite dev/HMR, two fail real shared-button
contrast. Next #52 fixes fresh-output/harness ownership, then #70/#49 repairs and
verification. No issue is closed at this checkpoint. Owner/creative decisions
remain in #115/#116; no merge or publication is performed.

## Current: closeout roadmap and final owner batches — 2026-11-09

Alan requested a roadmap to close as much existing work as the evidence permits,
finish his creative piece, and handle manual review/page creation at sprint end.
The [detailed map](../roadmaps/sprint-closeout-2026-11-09.md) is linked from overall
[#84](https://github.com/egohygiene/egohygiene.io/issues/84) and setup
[#88](https://github.com/egohygiene/egohygiene.io/issues/88).

The order is Wave 0 acceptance reconciliation (#51/#75/#61/#69), #34 A/B/C
synthetic contract work, concrete #92/#52/#29/#57 reliability, #70 actual browser
acceptance for the existing surfaces, then #37's single review/closure packet.
Twelve issues are reconciliation candidates, not guaranteed closures. Preserve
all unmet original criteria and the exact source/evidence/integration boundaries.

New native children of #88 are
[#115](https://github.com/egohygiene/egohygiene.io/issues/115), the consolidated
license/contact/copy/manual-check/PR-review session, and
[#116](https://github.com/egohygiene/egohygiene.io/issues/116), the prepared website
and provider page packet plus one creative pilot draft. The worker performs
available checks/mechanical preparation first; only required owner actions are
batched for Alan. Page drafting covers both website content and a provider draft
or creation-ready private packet; actual public creation/activation stays later.

Milestone 1 now has 24 open issues and 11 historical closed issues. The existing
milestone 2 was renamed **Publication — first real product and launch**, retaining
its six open issues and the #21/#89 A → #96/#97 → #89 B/C → #38 → #39 sequence.
The other 34 open issues remain outside either milestone. Readback verified 29
updated issue bodies against exact planned text, preservation of existing issue
states/titles/labels/assignees/milestone numbers and all prior #88 child links,
and addition of #115/#116. No existing issue was closed or reparented.

Main remains `89fc70440f9c3cf32d37a6da83c7a2b969efa97d`; #105–#109 remain unmerged
at the heads recorded in the roadmap. Documentation branch
`docs/sprint-closeout-roadmap-2026-11-09` starts at #109
`8717b54d7fd64b6ef5895b163fb01fc840ffc437` and preserves the stack. Application,
browser, container and hosted qualification suites were not rerun for this
planning task; October runtime receipts below remain dated history.

Next implementation, when requested: Wave 0's criterion/evidence audit and #34 A,
then remaining reliability/browser/integrated work; prepare #115/#116 continuously
and reserve Alan's required actions for the end. No license/creative selection,
ontology adoption, merge, publication, account/DNS change, retirement, provider
activation or spending occurred.

## Current: #57 native proof saved; Docker walkthrough remains — 2026-10-26

[Draft #109](https://github.com/egohygiene/egohygiene.io/pull/109) stacks on #108. [Receipt](../development/static-serving-57.md) and [verification](../development/reviews/static-serving-57/verification.json) pin corrected source `9a44a48031e9715cb2c3d8945a6cb2cc800c2a37`. 101 tooling tests, tooling types/checks, normal build/raw and 388 actual Linux-native Caddy HTTP requests pass; all 45 artifact hashes match prior #29 controlled output. Native checks caught and fixed missing CNAME/webmanifest types. Three budgets fail; output investigations remain unresolved. Docker profile fails clearly before execution because Docker is absent; Task/Mac/container/browser acceptance remains pending. Hosted CodeQL succeeds; CI logs confirm the artifact gate fails (three findings), and dependency review reports unsupported repository/Dependency graph configuration. Browser steps are skipped.

Next: sync/walk through `task setup:store` and `task qualify:static` on Alan's Mac; #57 stays open for actual Docker B/C, then #70 and final #37. #105→#106→#107→#108→#109 remain drafts, old #73 awaits supersession review, main remains `89fc7044`. Licensing choices and prior acceptance gaps remain open. No deployment, merge, retirement or provider/purchase activation.

## Current: #57 implementation ready for exact-source verification — 2026-10-26

[Draft #109](https://github.com/egohygiene/egohygiene.io/pull/109) saves A `06a792a6c644d491acb60db0ae217513c8721450` before default-deny context, Caddy canonical/404 behavior and the explicit `qualify:static` profile. [Contract/walkthrough](../development/static-serving-57.md). Native Caddy 2.11.7 can run here; Docker/Task cannot. Next C pins fresh build/HTTP and failure-path evidence, preserving actual container/Mac acceptance for later. Main/earlier drafts/license choices and pre-existing qualification gaps remain unchanged.

## Current: #57 selected, audit saved before implementation — 2026-10-26

Alan selected #57 with local testing together afterward. [Contract](../development/static-serving-57.md) records default-deny context and generated-route Caddy serving, based on unmerged #108 `4faaebeb50b4202e8aaf9ee0012db0f836939f79`. Main remains `89fc7044`. Docker/Caddy binaries are absent; bounded source/verifier checks precede explicit Mac image/server acceptance. Next B implementation, then C evidence and sync. Licensing, prior drafts, output/budget/native/browser/hosted gaps remain open. No merge or deployment.

## Current: overnight drafts ready for morning reconciliation — 2026-10-26

Read the [compact handoff](overnight-2026-10-26.md). #105 → #106 → #107 → #108
remain stacked drafts; main stays `89fc70440f9c3cf32d37a6da83c7a2b969efa97d`.
#92 cleanup/upgrades, #52 compiler/freshness profiles and #29 CI repair have saved
A/B/C evidence. #108 tested B `bdc3565197f56c71f128488d7c39d74172dcfea7`: format,
zero-error lint, types/checks, 344 units/152 catalog/66 tooling/four semantic/one
consumer/three smoke pass. The complete non-browser run fails artifact budgets
with an unexpected old bundle (six findings); controlled output has the existing
three findings. Both output anomalies remain unresolved, with no retry workaround.

CodeQL passes on GitHub at B; CI/dependency review still fail. Native Storybook
remains environment-blocked and Chromium/manual checks deferred. License choice,
old-font/private-merch dispositions, budget/output acceptance and old #73
supersession await sync before integration. Next setup #57 → #70 → #37, then
existing environment/construction-preview/product sequence. No activation/deploy.

## Current: #29 implementation saved for local verification — 2026-10-26

Draft #108 saved A `0a34ca245597f323c2e1bf3f06a9d947b5462a1d` before current
format/lint repair and supported CodeQL/shared CI profiles. [Receipt](../development/ci-baseline-29.md)
and [commands](../../tests/README.md) describe strict ci:check/ci:browser/full scopes.
Four obsolete lint exemptions are removed; original protected bytes and license
choices remain unchanged. Next is exact-source C and separate automatic-hosted
refresh. #52 output/native/budget/browser gaps remain; old #73 and all new drafts
await morning review. No main merge, license selection or deployment.

## Current: #29 audit saved before CI repair — 2026-10-26

The overnight batch reaches #29 from #107 C
`3d44df671069300e13324fb3f17e3762986e7892`, on `fix/ci-current-29`.
[Contract/audit](../development/ci-baseline-29.md) records current format/lint,
invalid CodeQL workflow use, separate dependency-review limitations and deliberate
porting of useful old #73 work. Save A before B; retain source-specific evidence.
Use #52 profiles, strict artifact/native prerequisites and all browser selections.
Chromium remains deferred; #52's intermittent output finding remains unresolved.
No license choice or merge; #105/#106/#107/#73 remain open and main unchanged.

## Current: #52 local evidence saved; #29 next — 2026-10-26

Draft #107 tested B `47c25784b6853a415257a88150e2851d0b147e7a`.
[Receipt](../development/local-profiles-52.md) and [verification](../development/reviews/local-profiles-52/verification.json)
record passing complete types/checks, 344 units/152 catalog/58 tooling/four semantic/
one consumer checks. Browser discovery covers 31/106/6/4 cases, zero executed.
Fresh smoke initially caught a replaced homepage shell; controlled unchanged-source
named/direct repeats pass. [Cause remains unresolved](../development/reviews/local-profiles-52/output-investigation.json); do not call retry a fix.
All 45 final website artifacts match #92 B exactly. Native Storybook, three budgets,
hosted failures and manual/browser acceptance remain open. Next authorized work is
#29 CI/formatting and deliberate #73 reconciliation; no licensing choice or merge.

## Current: #52 implementation saved for verification — 2026-10-26

[Draft #107](https://github.com/egohygiene/egohygiene.io/pull/107) stacks on #106;
A `25ab678b7d713c2b0232f8d8903c7d3e7f3152ae` preceded strict compiler repairs,
fresh all-app smoke, browser inventory protection and named Taskfile profiles.
Read [the receipt](../development/local-profiles-52.md) and [commands](../../tests/README.md).
Next is exact-source C verification, then #29 formatting/CI reconciliation. Native
Storybook, three artifact ceilings and actual browser/manual acceptance stay open.
No licensing choice or merge; main remains `89fc7044`.

## Current: #52 audit/contract saved for implementation — 2026-10-26

The overnight batch proceeds to #52 from #106 head
`c5935ae45d582af19a4175db1f1e05168393e0f6`. Branch `fix/local-profiles-52` stacks on
`refactor/bounded-sweep-92`; #105/#106 remain draft. [Contract and inventories](../development/local-profiles-52.md)
record 58 tooling/27 unit compiler diagnostics, incomplete passing browser types,
all 14 workspace/three story-profile passes, and 31/106/6/4 browser discovery counts.
No browsers executed. Save A before compiler/profile/fresh-smoke implementation.

Reuse existing qualifier/runners and pinned Taskfile adapter; no new orchestrator,
strictness reduction or budget increase. Native Storybook OS limitation and three
artifact failures remain explicit. Next after #52 evidence is #29 CI/#73 repair.
Main remains89fc7044; licensing, merges, deployment and activation are not selected.


## Current: #92 delivered in draft; #52 next — 2026-10-26

The authorized overnight batch is #92 → #52 → #29; licensing and merges wait
for next sync. [Draft #106](https://github.com/egohygiene/egohygiene.io/pull/106) is
stacked on #105; tested B `a5e99afb060da64928bcf38cc1901e3b34889bb7` implements
feature-local card/metadata/styles, per-call selector reuse and the targeted
Storybook 10.6.2 security update. [Receipt](../development/bounded-sweep-92.md) and
[verification](../development/reviews/bounded-sweep-92/verification.json) retain A/B/C.

Checks/types, 344 units/152 catalog tests, normal/preview builds pass. All27 HTML
files match after emitted bundle-name normalization; CSS and public assets match
exactly. JS grows 191 bytes; no performance claim. Native Storybook fails on this
sandbox's OS interface restriction; an explicitly limited build-only probe passes,
not native startup/security qualification. Four component browser cases discovered,
zero executed. Existing three budgets and source hosted checks fail; no gate changed.

Next: #52 compiler/profile/fresh smoke work, then #29 formatting/CI/#73 reconciliation.
#92 native/browser acceptance, #59 license/font/private-merch decisions and prior
roadmap gaps remain open. Main stays `89fc7044`; no merge/deployment/activation.

## Current: overnight #92 → #52 → #29 batch — 2026-10-26

Alan authorized several issues while asleep, with licensing reconciliation and
merges at the next sync. Main stays `89fc70440f9c3cf32d37a6da83c7a2b969efa97d`;
#105 remains draft at `2b9ebe5d3aba4f7cccb277252d15a48325ff205d`, used as #92's input.
[Draft #106](https://github.com/egohygiene/egohygiene.io/pull/106) on
`refactor/bounded-sweep-92` stacks on that draft; neither license patch is applied.
A `0999d984a427021975ded11d596b552a615061e0` preceded B component/selector cleanup
and targeted Storybook 10.6.2 update. A native Storybook build is now explicitly
blocked by this sandbox's denied OS interface enumeration; no security downgrade
or insecure flag is used. Read the implementation receipt for exact dependency
changes and remaining experiment peer warnings. [#92 audit/baseline and selected changes](../development/bounded-sweep-92.md)
cover feature-local component ownership, bounded lookup reuse and a source-backed
Storybook 10 security update, with obsolete direct-package cleanup only if verified.

Fresh install, check/site types, 341 units/152 catalog tests, website/static
Storybook builds pass at the input. Existing three artifact-size findings remain.
#52 baseline separately finds incomplete/failing tooling/unit types and missing
profile/fresh-build coverage; #29 will adapt useful old #73 fixes to current code.
Save A before each implementation; retain exact-revision evidence and draft links.
No Chromium, merge, deployment, provider activation or new licensing grant.
Morning review: licensing/remaining evidence and ordered draft integration.


## Current: #59 verified draft; owner license selection next — 2026-10-25

#104 merged at `89fc70440f9c3cf32d37a6da83c7a2b969efa97d`; #56 closed completed.
[Draft #105](https://github.com/egohygiene/egohygiene.io/pull/105) on
`docs/licensing-provenance-59` saved A `90a1a69cc42dcd8bdb2730e7b0dc2af691bd110c`
before notice/proposal B `e366e07b078070f805fd70d8036950ac81bd336e`.
[Audit and remaining acceptance](../legal/licensing-59.md) and
[verification](../legal/reviews/licensing-59/verification.json) retain exact sources.

Verified independent MSW/font notices, 55 binary/four inline SVG source identities,
font terms, local references/JSON and both inactive license patches. Isolated
applications produce exact source texts/aligned metadata; mixed application is
rejected. Active LICENSE remains empty and package metadata unchanged. Normal
build passes: all 44 previous artifact files are byte-identical; only the 2357-byte
font notice is added. Root MSW worker/notice are not part of this website artifact.
No unit/type/browser suite rerun for notice/docs-only changes.

Artifact qualification still fails the same three budget categories: documents
319972 raw/86924 gzip bytes and total 1289603 raw bytes. Source-head hosted validate
40260560022 and dependency-review 40260560048 failed. No gates changed; browser,
hosted, performance and production acceptance are not inferred from local success.

Next: Alan selects one [reviewable software-license proposal](../legal/proposals/README.md),
then apply that choice, record its durable decision and complete final declaration
alignment. #59 stays open for that selection, the old-font full-license evidence/
reviewed disposition and maintainer reconciliation of private #32 obligations.
#31/#32/#59 visibly retain those obligations; #32 remains closed, public #100 stays
separate. #92 follows resolution/sync. Draft #105 is unmerged; no deployment,
provider activation, private-source fetch, source-store retirement or new grant.

## Current: #59 notices and inactive proposals — 2026-10-25

[Draft #105](https://github.com/egohygiene/egohygiene.io/pull/105), branch
`docs/licensing-provenance-59`, saved audit A at
`90a1a69cc42dcd8bdb2730e7b0dc2af691bd110c` before B. #104 is merged at
`89fc70440f9c3cf32d37a6da83c7a2b969efa97d`; #56 is closed completed.
[Audit](../legal/licensing-59.md), [scope](../../LICENSING.md),
[notices](../../THIRD_PARTY_NOTICES.md) and [inactive proposals](../legal/proposals/README.md)
now preserve verified MSW terms, exact old-font embedded terms and separate
creative/archive boundaries. Contributor provenance guidance and the historical
MIT record are retained. No active LICENSE, package metadata or asset bytes change.

#31/#32/#59 live tracker receipts keep incomplete private-merch B/C work visible;
#32 stays closed, #100 public-store obligations stay separate. Next: verify both
proposal applications in isolation, all inventory/notice hashes, local links and
normal build copying. Then sync on Alan's software-license selection and remaining
font/private-publication dispositions. #59 final alignment remains open; #92 is
next after resolution/sync. Prior hosted/size/browser gaps remain; no deployment,
provider activation, private-source fetch or source-repository retirement.

## Current: #104 merged; #59 audit checkpoint A — 2026-10-25

Alan authorized merging #104, completed at
`89fc70440f9c3cf32d37a6da83c7a2b969efa97d` with the exact reviewed tree, then #59.
Branch `docs/licensing-provenance-59` starts there. [Audit](../legal/licensing-59.md)
and code/asset inventories identify the initial README-era MIT notice versus
current empty LICENSE/Apache metadata, exact MSW notice gap,55 binary assets and
four inline SVG sources. Existing identity/Heartburst hashes match; no private
source or master fetched. Old Atkinson binaries have custom embedded terms, not
an inferred modern OFL license; full historical license retrieval remains a gap.

Save A before safe notice/provenance changes and concrete inactive MIT/Apache
alignment patches. First-party license choice remains Alan's decision; root
LICENSE/metadata stay unchanged until selected. Private merch#32 is separate from
public store#100: remaining private obligations stay visible under#31/#59, without
silently reopening32 or importing private content. No deployment/activation.
Existing hosted/size/browser gaps remain; no gates changed. #92 follows #59 sync.

## Current: #56 local A/B/C delivered — 2026-10-25

[Draft #104](https://github.com/egohygiene/egohygiene.io/pull/104) on
`chore/source-hygiene-56` follows merged #103/main
`3a7527697fd9726279f809ca89235f2fbf5ac88e`. A was saved before B; implementation
`2697f5a967a950d7e4abb3d77615478a83567c0c`, tree
`d27295f399faf0496382f9c8b27d70161d9c2b8b`. [Contract/receipt](../development/source-hygiene-56.md),
[verification](../development/reviews/source-hygiene-56/verification.json) and the
per-file inventories record66 removed generated files (8,545,235bytes),26 obsolete
empty stubs removed,35 required/future empty paths retained with owners. Storybook
now emits `.cache/storybook`; legacy output is ignored. No active feature/contract,
lockfile/version, canonical token/MSW/fixture or preservation artifact changed.

Fresh clean-checkout frozen install, selected types/checks,341 units,three build
smoke checks,one isolated consumer test and all four sequential builds pass.
All66 app artifact files are byte-identical to the fresh merged-source baseline.
Storybook59/62 files match; three generated differences are documented. Unit and
31+4 browser discovery are unchanged; zero browsers executed. Git stays clean
through regeneration, removed output roots stay untracked and old blobs recover.

Same three artifact budgets and source hosted CI/dependency/CodeQL fail; no gate
changed. #53 C browser/visual, prior build collision, #73 conflicts and #90/#100
acceptance remain with existing owners. This final follow-up is docs/evidence only;
#104 remains draft/unmerged. Next: sync, then **#59 licensing/asset provenance**.
No new ADR: existing source/output ownership applies; #26 backfill remains gated.
No deployment, purchasing, provider activation or history rewrite.

## Current: #56 checkpoint B — 2026-10-25

A was saved in [draft #104](https://github.com/egohygiene/egohygiene.io/pull/104) at
`f7311c089b2197658851eff166ceb6486aa3cd9d` before removal. B removes precisely66
historical output files and26 inventoried obsolete empty stubs. Storybook's build
command explicitly writes `.cache/storybook`; the legacy root output is ignored.
The other35 empty files, canonical tokens/MSW/fixtures and preserved history stay.
README links the contract. No runtime behavior, external version, lockfile or gate
change. Publish B, then perform C in a fresh checkout with removed roots absent.
Browser acceptance remains deferred. Sync after local delivery before #59.

## Current: #103 merged; #56 checkpoint A — 2026-10-25

Alan authorized #103 integration as the prerequisite, then continued #56. Merge
`3a7527697fd9726279f809ca89235f2fbf5ac88e` exactly matches reviewed #103's tree.
#53 C browser/visual acceptance remains open; refreshed hosted checks failed and
no gate changed. #73 remains for #29/#52. Branch `chore/source-hygiene-56` starts
from this merge after recovering a fresh clone from GitHub.

[Source hygiene contract](../development/source-hygiene-56.md) and its per-file
inventories classify66 generated outputs (8,545,235bytes) and61 empty files.
Remove26 confirmed obsolete stubs; retain21 required/incomplete and14 intentional
future paths with owners. Preserve reserved ADRs, licensing/governance gaps,
token source exports, MSW, fixtures and historical evidence. Save A as a draft
before B cleanup, then fresh-checkout C. Next after delivery/sync is #59.
No deployment, activation, private material or repository history rewrite.

## Current: #53 implementation and local review — 2026-10-25

Draft [#103](https://github.com/egohygiene/egohygiene.io/pull/103) contains A/B and
local C evidence, based on main `b075e237fb5100b8962217b16e8378542841c51f`.
Source B `67f1b3a1f693f69999e515fc52b93f43afbcd308` (tree
`3764e26158e59802172e99b211c3f4b7b71ec330`) owns explicit visualization CSS/themes,
canonical Storybook imports, three toolbar themes and provider-story ownership.
[Receipt](../design/component-styles-53.md), [evidence](../design/reviews/component-styles-53/verification.json)
and ADR 0015 preserve decisions, exact checks and reproducible consumer commands.

42 units plus one isolated build-contract test pass; affected types/checks and
fresh Storybook/docs/playground/website builds pass. Four browser cases are
retained, zero executed. The website needed a sequential retry after one output
collision; #52 retains investigation. Three artifact-budget categories and source
hosted CI/dependency/CodeQL fail; no gates changed. C actual rendering/visual review
and same-document story switching stay with #37/#52. #53 remains open.

Catch-up PRs #87/#93/#94/#95/#98/#99/#101/#102 are merged; #73 stays deferred for
18 content conflicts under #29/#52. Reopened merge-auto-closed #90 and #100 to
retain contact/copy/browser and retirement gaps. Old store remains intact. Main
contains the merge receipt; #103 remains draft and unmerged. This C follow-up is
documentation/evidence only. Next: sync, then **#56**; remaining order unchanged.
No deployment, publication, spending or real product/provider activation.

## Prior: #53 checkpoint B implementation — 2026-10-25

Draft [#103](https://github.com/egohygiene/egohygiene.io/pull/103) follows saved A
`d04eb0d83239dfc509bf0ff4747dc75c1508ca2b`. Orbit now owns an explicit stylesheet
export and themes dependency; playground/Storybook declare its import. Root
Storybook dependencies are explicit, with no external version upgrades. ADR 0015
and the package README document this private workspace contract.

The isolated consumer builds without UI/app code/styles; four deferred browser
cases cover representative stories, standalone themes and provider ownership.
Local focused units/types, workspace checks and corrected Storybook build pass.
Save B, then bind the final local evidence to fetched clean B. Actual Chromium
and manual acceptance stay deferred to #37/#52. Sync before #56; no new PR merge,
deployment or activation. Earlier merge and hosted/size limitations remain below.

## Prior: #53 checkpoint A — 2026-10-25

After the authorized catch-up merges, #53 starts from main continuity
`b075e237fb5100b8962217b16e8378542841c51f` on `fix/component-styles-53`.
[Contract](../design/component-styles-53.md) records explicit stylesheet/theme/provider
ownership. A imports canonical UI styles into Storybook, adds high-contrast and
makes the toolbar opt out for the real ThemeProvider/ThemeToggle story. A single
always-called effect avoids conditional-hook ownership. No runtime provider change.

Existing UI Storybook types and scoped Biome pass (two informational strict-key
suggestions); no browser execution. Save A as a draft before B moves Orbit CSS
into an explicit themes-dependent visualization export, then add standalone
consumer proof and local C evidence. Sync afterward before #56. Existing #73/
#29/#52, browser/size/hosted and #100 retirement gaps remain. No merge of this new
work, deployment, purchasing or provider activation is implied.

## Current: catch-up merges complete, #53 selected — 2026-10-25

Alan explicitly authorized merging completed PRs, then starting #53. Merged
#87 → #94 → #95 → #98 → #99 → #101 → #102 using merge commits and expected-head
checks. #94 already contains #93's roadmap ancestry; GitHub subsequently confirms
#93 merged. No source branch was rewritten. Final merged main:
`f9a687d8636a3e62b4fb103a9faf0d897b3d9319`; tree
`1150fd61778520cbdc7fa3371773af1b50b5e487` exactly matches reviewed #102
`6c022ab984d3952f087de0008da83c6891488140`. [Exact merge receipt](merges-2026-10-25.json).
This continuity follow-up is documentation only.

The older #73 CI draft remains open: its stale history has 18 content conflicts
against current code. Reconcile it under already scheduled #29/#52, without
broadening #53 into a CI repair. All refreshed pre-merge validation/dependency
checks failed; prior source reports also retain CodeQL failures. GitHub accepted
the merges without a gate/ruleset change. No new hosted/browser/production pass is
inferred. Issue acceptance remains open where browser/manual facts are missing.

#100 destination preservation is now integrated. Wiki/platform-state disposition,
source delta/cutover and final repository retirement remain open; old store remains
intact. #38/#9 actual product/contact/policy facts and #90/#91/#60/#49/locale browser
acceptance remain with their existing owners. No product/provider/deployment state
was activated.

Next authorized task: **#53** canonical Storybook styles/theme ownership and an
explicit standalone visualization style contract. Branch `fix/component-styles-53`
starts from the merged main snapshot. Save A before B, retain local focused checks
and deferred Chromium; sync after delivery before #56. Remaining approved queue
#56/#59/#92/#52/#29/#57/#70/#37 and later environment/real-product phases unchanged.

## Current: shared accessibility #49 local delivery — 2026-10-25

Alan authorized #49. [Draft #102](https://github.com/egohygiene/egohygiene.io/pull/102),
branch `fix/shared-accessibility-49`, targets #101's `docs/store-retirement`.
A was saved first at `d463f3878aa58384823e4d1297313187622e869e`; B source is
`de42f5ed5fbeeeb2456cfd380177898f7afb9048`, tree
`a29cd7707e62b0a08ca4ec73c169283fb1cf8cb3`. Published/staged trees matched;
fresh builds used clean fetched B. This C update changes documentation only.
Main remains `07d25941ceeefa53089afa025b612c6aa54f36c4`; earlier drafts unchanged.

[Receipt](../design/shared-accessibility-49.md), [verification](../design/reviews/shared-accessibility-49/verification.json)
and ADR 0003 follow-up record shared semantic action/focus pairs, solid readable
primary/Orbit labels, ghost/loading foregrounds, docs selected-link text/underline
and resilient shared reduced-motion enforcement. Existing #37 guards are retained.
No dependencies, generated tokens, routes/catalog/provider settings changed.

52 focused tests, five affected package/app types, scoped browser/source-test types,
workspace checks and fresh website/docs/playground builds pass. Ten new browser
definitions are typechecked/discovered; zero executed. Six deliberate important-
style lint warnings remain, no suppression. Artifact inspection:44 files/202 refs;
three existing categories fail (documents 317,615/20,000 raw; 85,673/10,000 gzip;
total 1,287,727/1,140,000 raw). Source hosted CI 40227707743, dependency 40227707737
and CodeQL 40227708014 failed. No gate/budget changed or workflow dispatched.

B implementation/local C evidence is ready for review. #49 remains open: A's fresh
computed-browser inventory and C keyboard/contrast/forced-color/motion/layout,
native zoom and screen-reader acceptance remain with the final Mac #37/#70 pass.
#52 must include the independent playground and docs profiles. Source calculations
and JSDOM checks are not browser evidence or accessibility certification.

Next: sync, then **#53** Storybook/standalone consumer style loading. Remaining
queue #56/#59/#92/#52/#29/#57/#70/#37 and later environment/real-product phases
stay unchanged. #100 C remains open; old store intact. No merge, deletion,
deployment, purchase or product/provider activation.

## Prior: standalone store preservation / #100 — 2026-10-25

After #50, Alan clarified the separate `egohygiene/store` repository and requested
migration of useful material before removing it. [#100](https://github.com/egohygiene/egohygiene.io/issues/100)
owns this bounded detour; branch `docs/store-retirement` starts from draft #99 at
`f901ed6e064f8045eea5d9e1633a43707b96e924`. Main and all prior drafts are unchanged.
No source repository was deleted/archived, no issue was silently closed, and no
cart/provider/deployment code was activated. #49 remains next functional work.

Read [the handoff](../migration/store-retirement/README.md),
[backlog](../migration/store-retirement/backlog.md),
[verification](../migration/store-retirement/verification.json) and
[ADR 0014](../architecture/decisions/0014-standalone-store-retirement.md).
Source main `5786fd40bfe40b0d338eb96087355b98f7e16d42`, tree
`65404b0dda75c001cc2192125c090c908c3572d4`, has 111 files. Runtime code is unchanged
from the earlier #75 audit. A 224,880-byte self-contained Git bundle preserves
35 commits/28 named refs (7 branches,19 PR heads,2 PR merge refs; HEAD also named).
A compressed public GitHub export retains 16 issue/19 PR records,11 conversation
comments and captured review activity. Original16 issue bodies/comments are also
readable in Markdown; each has an existing website owner or distinct deferred
research disposition. Original MIT notice is preserved; private Incompris sources
are excluded. Unique async/cart code is recoverable inactive reference only.

Local offline recovery passes: bundle/record checksums, fresh mirror clone/fsck,
all refs/commits,111 source-file paths/modes/blob IDs/sizes/SHA-256 and license bytes.
Three negative probes reject corruption/count/digest mismatches. Reachable Git
blobs contain no LFS pointers/submodule files and no matches for six targeted
credential patterns; this is not a comprehensive secrets/rights audit. No new
application/browser/hosted passes are claimed; #50 evidence and prior size/CI gaps
retain their source-bound limits.

Next: review/integrate the preservation draft, refresh source deltas and complete
#100 C before retirement. Wiki is enabled but could not be read; its content/state
is unverified. Settings/projects/integrations/actions and other uncaptured GitHub
state need explicit disposition. Current GitHub tools do not expose repo deletion/
archive administration. Do not delete while the destination is draft-only or call
a Git bundle a complete GitHub service backup. Functional setup then resumes #49,
with the existing #88 order and later environment/real-product phases unchanged.

## Prior functional checkpoint: #50 local A/B/C delivered — 2026-10-25

Alan authorized all bounded #50 work. [Draft #99](https://github.com/egohygiene/egohygiene.io/pull/99)
on `fix/content-markdown-50` targets #98's `fix/ecosystem-links-60`. A was saved
first at `7f6a17b152fa4a57eea2ee88c2bb3a8cd05699af`; B source is
`1a5fbdf67fe11fb865cee1f4f93046513b0df95c`, tree
`ea944a6a56a292abaf1666a1d90cf06e2903db38`. Published/staged trees matched and
fresh build evidence used clean fetched source. This follow-up changes docs only.
Main remains `07d25941ceeefa53089afa025b612c6aa54f36c4`; #99/#98/#95/#94/#93/#87/#73
are draft/unmerged. No prior branch was modified or retargeted.

Read [the #50 receipt](../design/content-markdown-50.md),
[verification](../design/reviews/content-markdown-50/verification.json) and
[ADR 0013](../architecture/decisions/0013-shared-safe-markdown.md). One private
CommonMark/HAST boundary now drives docs React and the escaped HTML helper;
HTML/code stay literal, original decoded URLs use one policy, source indentation
and caller identity are preserved, missing descriptions are omitted. Four docs
guides/home guidance match the real pinned setup and scoped commands. Only two
new dependency versions were added; no existing version or toolchain pin upgraded.

Local passes: 50 content +14 docs DOM tests, unchanged strict content/docs types,
temporary browser-definition types, scoped eight-file Biome, workspace checks,
frozen script-disabled install and docs/normal website builds. Six docs app-shell
routes and six linked assets pass loopback HTTP. Docs remains a client-rendered
SPA: these GETs are not initial Markdown HTML or browser navigation evidence.
Five browser definitions are retained/discovered, **zero executed**. #52 should
include docs types/journeys in permanent profiles; #37 executes Chromium later.
All 44 website files exactly match #60 by path/size/hash, and artwork bytes match.

The artifact scanner still fails exactly three existing ceilings: documents
317,615/20,000 bytes; document gzip 85,608/10,000; total 1,287,210/1,140,000.
Source hosted CI 40207096653, dependency review 40207096571 and CodeQL 40207096735
failed. No gates/ceilings changed or workflow manually dispatched. Local focused
checks are not full engineering, hosted, browser, accessibility or production
qualification. #90 contact/copy, #91/#60/locale browser acceptance remains open.

Next: sync on #50 draft/local delivery, then **#49 shared focus/contrast/motion**,
reusing #37's prior fixes. Remaining setup order: #53 → #56 → #59 → #92 → #52 →
#29 → #57 → #70 → #37. The later #21/#89 A → #96/#97 → #89 B/C construction
preview → #38/#39 real products/release sequence remains unchanged. #50 stays open
for review/integration; no merge, deployment, product/provider activation, private
records, package publication, paid service, purchase or spending.

## Historical: #50 B shared Markdown implemented — 2026-10-25

[Draft #99](https://github.com/egohygiene/egohygiene.io/pull/99) stacks on unmerged
#98. A contract/optional metadata fix was saved at
`7f6a17b152fa4a57eea2ee88c2bb3a8cd05699af` before B. Main and prior drafts remain
unchanged. [The receipt](../design/content-markdown-50.md) and
[ADR 0013](../architecture/decisions/0013-shared-safe-markdown.md) explain the shared
CommonMark/HAST boundary, literal HTML, original-URL policy and dependency scope.

B replaces content/docs splitters, preserves source indentation/caller identity,
and corrects all four guides and home commands. 50 content + 14 docs DOM tests,
strict package/docs types, docs build and workspace checks pass locally. Frozen
install passes; two new dependency versions, no existing version upgrades.

Next in #50: pin C evidence to this published B source; docs loopback shell/asset
smoke, normal website artifact comparison, browser-definition types/discovery and
hosted-status refresh. Actual Chromium remains deferred to #37. Then sync on #50;
#49 is next in the approved setup order. No merge, deployment, provider/product
activation, package publication, paid service or spending.

## Historical: #50 A contract and optional metadata repair — 2026-10-25

Alan selected #50 after reviewing the current roadmap and reaffirming continuity
notes with each checkpoint push. Restored the pruned checkout from GitHub and
refreshed #50, main, open drafts and #98 workflows before editing.
Working branch `fix/content-markdown-50` is based on unmerged #98 at
`e4e3ec2ece527e707eda0366c2ccee9b8cc6dd92`; main remains
`07d25941ceeefa53089afa025b612c6aa54f36c4`. Prior draft branches are unchanged.

[The A contract](../design/content-markdown-50.md) and
[ADR 0013](../architecture/decisions/0013-shared-safe-markdown.md) select one
CommonMark tree for framework-independent content and React/HTML consumers.
A fixes the reproduced optional-description TS2375 by omitting the missing field;
strict options/profile remain unchanged. Empty/heading-only regressions pass.
Pinned Node 24.21.0/pnpm 11.28.5, frozen install with scripts disabled; package
types and four focused tests pass. These are A checks, not B rendering evidence.

Next within selected #50: save A in a draft on #98, then B shared parsing/docs
integration and C focused local review, with actual Chromium deferred to #37.
The existing website artifact-size, hosted and browser/contact gaps remain.
No merge, deployment, product/provider activation, package publication or spending.


## Historical: ecosystem card links #60 A/B implemented — 2026-10-24

Alan selected #60 after #91 C. [Draft #98](https://github.com/egohygiene/egohygiene.io/pull/98)
on `fix/ecosystem-links-60` targets #95's `docs/public-rendering-91a` at
`54e8dac7dcc3206dca05efd2951f1233daba9d99`. A's destination contract was saved in
that draft at `a3f655f0af6142a353a900b6516fe6a5a2740bba` before B implementation.
Source `b47e7e4165d83feba64ec7320f97943be9140b29`, tree
`e3da3c89b67ed39d2159b6dd1f73be95ed64b24e`, changes six code/message/test files.
Published tree equals local staging; fetched source was clean. Main remains
`07d25941ceeefa53089afa025b612c6aa54f36c4`; #98/#95/#94/#93/#87/#73 stay unmerged.

Read the [#60 receipt](../design/ecosystem-links-60.md) and
[verification](../design/reviews/ecosystem-links-60/verification.json). Every
registry card now has one native locale-aware heading link. Six paths remain
honest project status pages; `/store` retains the explicit curated storefront.
External repository labels now name their project, GitHub and external context;
URLs remain unchanged. Directory/gateway copy is visitor-facing. No registry,
route/schema/dependency/catalog/purchase change or new architecture abstraction.

Local checks passed: 81 focused tests in eight files; application/Node/domain and
browser types; workspace/exports/433 messages/cycles/portable boundaries; four-file
Biome; normal build; all 26 raw pages/ten sitemap entries and 52 known-page plus
four discovery HTTP responses. Eight new browser definitions are discovered within
21 site cases, **zero executed**. Independent review corrected the skip-link
fragment in the retained Back expectation. C stays open for real keyboard/reload
acceptance on Alan's Mac. Prior #90/#91 acceptance gaps remain.

Artifact qualification still fails exactly three existing budget categories:
documents 317,615/20,000 bytes, document gzip 85,608/10,000, total
1,287,210/1,140,000. No other targeted findings across 44 files/202 references;
artwork bytes match. No ceilings/gates changed. Source hosted CI 40111860555,
dependency review 40111860579 and CodeQL 40111860933 failed. Focused local passes
are not full engineering, hosted CI, browser or production qualification.

Next: sync on #60 A/B and local C evidence, then **#50 shared content/Markdown
contract** in #88's approved order. #60 remains open for browser acceptance and
integration. #52/#92/#37 own size/final disposition; #49/#70 browser/accessibility,
#57/#89 intended server/host. Deployment preview #21/#96/#97/#89 follows setup;
real commerce #38/#39 follows separately. No merge, deployment, activation or spending.



## Historical: public rendering #91 C locally reviewed — 2026-10-24

Alan authorized C. [Draft #95](https://github.com/egohygiene/egohygiene.io/pull/95)
remains on `docs/public-rendering-91a`, based on unmerged #94. Source
`7d845bb447ccaaba8fe582a654e318e6e8315bf0`, tree
`276ea647aebc0f73887a4eb5ec2d3536d5411452`, parent
`29e24b646c494b9bb915a40d7a4098fa800e1627`. Published tree matched local staging;
fetched source was clean. Main stays `07d25941ceeefa53089afa025b612c6aa54f36c4`;
#87/#93/#94/#95/#73 remain unmerged and retain their existing bases.

Read the [C review](../design/public-rendering-91c.md) and
[verification](../design/reviews/public-rendering-91c/verification.json). C found
and fixed a concrete local Vite preview defect: clean `/about` returned the home
artifact despite a generated about page. A preview-only receipt-validated mapping
now serves all known clean GET/HEAD paths correctly, preserving queries. Dev and
isolated-preview behavior remain; actual host configuration is still separate.

Local results: types/boundaries, 152 catalog/build/preview contracts, 14 raw-check
contracts and 158 focused units pass. Normal/isolated builds pass at published
source; all 44 normal files match B's artifact hashes. Parse-only inspection
passes for 26 pages/ten sitemap entries, and 52 known-page HTTP responses plus
four discovery responses match generated bytes. Thirteen browser definitions are
discovered but **zero Chromium journeys ran**. Repeated HTTP is not browser reload.

The unchanged artifact qualifier still fails three aggregate ceilings: documents
317,310/20,000 bytes, document gzip 85,496/10,000 and total 1,286,833/1,140,000.
Per-document diagnostics clarify scale; catalog HTML alone is 42,139 bytes.
#52 owns budget semantics, #92 justified reductions, #37 final integrated review.
No cap/gate changed. Source hosted CI 40107715178, dependency review 40107715175
and CodeQL 40107715276 failed; no new diagnosis or manual dispatch.

Observed local Vite unknown routes/missing assets still return home HTML with
status 200, and 404.html itself returns 200. #57 owns intended local static-server
status/MIME/redirect proof, #89/#39 actual deployment. #91 remains open for browser
acceptance; #90 contact/copy and manual review remain. No fresh production/provider
qualification, product activation, merge, deployment or spending.

Next: sync on C, then **#60 ecosystem links** in #88's finite setup order. The
retained #21/#96/#97/#89 environment/public-preview track follows setup and precedes
#38/#39 real commerce. It is planning, not deployment authority.

## Historical planning addition: environments and production preview — 2026-10-23

Alan requested durable issues for local/dev/staging/production deployments and an
under-construction production site. Created [#96](https://github.com/egohygiene/egohygiene.io/issues/96) for deployment commands
and [#97](https://github.com/egohygiene/egohygiene.io/issues/97) for the banner/site-stage behavior, both in milestone 2.
Reused #21 for the environment/IaC decision and #89 for actual host selection and
publication, updating #84/#31/#88/#39 to keep the early preview separate from
real-product launch. See the [ordered roadmap](../roadmaps/store-launch.md).

After the finite #88 setup/local engineering pass: #21 + #89 A, then #96/#97,
then #89 B/C production preview, then #38/#39 commercial readiness/release.
The website can be public before merchandise is ready; purchasing stays disabled.
Pulumi remains conditional and a no-paid-plan/manual path is required. Existing
native parent relationships were preserved; new tasks are linked, not reparented.

Live refresh: main `07d25941ceeefa53089afa025b612c6aa54f36c4`; draft #95 input
`61dd52d93c5a1b69e7eb2dea4de443a39737a48e`, still based on #94. This docs-only
follow-up changes no application output. No infrastructure, deployment, account/DNS
change, merge, product activation or spending. Current implementation and its
source-bound evidence remain #91 B below; no application suite was rerun.

**Next implementation: #91 C**, including the outstanding artifact-size disposition,
then #60. The deployment planning request does not reorder #88 or waive hosted CI,
browser, contact/copy or production-qualification gaps.

## Historical implementation: public rendering #91 B implemented — 2026-10-23

[Draft #95](https://github.com/egohygiene/egohygiene.io/pull/95), branch
`docs/public-rendering-91a`, still targets #94's `docs/website-essentials-90a`.
B source `3860d6062c8759a6bf522f6f50f74adff3266345`, tree
`c718864e270bacf0d1ea943e11face275f32de14`, parent A continuity
`487ae3b9fc7be10c81de26d3e2ec529418ea3fae`. The published GitHub tree exactly
matched local staging; fetched source was clean. This follow-up records evidence
and continuity without changing application output. Main remains
`07d25941ceeefa53089afa025b612c6aa54f36c4`; #87/#93/#94/#95/#73 remain unmerged.
No branch integration or retarget occurred.

Alan asked to proceed after trying the local preview. B implements
[ADR 0012](../architecture/decisions/0012-static-public-route-rendering.md) and the
[A contract](../design/public-rendering-91a.md). Read the
[B implementation/evidence receipt](../design/public-rendering-91b.md): shared
route objects, one frozen public catalog/curation snapshot for both builds,
build-only static rendering, consistent metadata/canonicals/social text,
26 page documents plus a noindex 404, ten-entry sitemap, basic llms.txt and a
deterministic route receipt. Sixteen provisional/demo/reserved pages remain usable
but noindex. Heartburst remains approved public artwork, not a garment approval.

Client startup hydrates only a matching generated path; empty/mismatched shells
render afresh. Source-language/default controls precede restoration of theme,
locale and URL filters. Legacy redirects wait until hydration; preferences and
stable IDs survive. Unknown/stale publication policies, route mismatches, render
failures and unresolved asynchronous content fail generation. No schema, catalog,
dependency, artwork, real locale, purchase guard or provider changes occurred.

Local passes: app/Node/domain/browser types; workspace/exports/locales/cycles and
portable boundary; 144 catalog/build-output tests; 158 focused unit/DOM tests in
20 files. Two normal builds at clean published source produced byte-identical
44-file artifacts. Isolated preview also built successfully. Raw parsing confirms
all 26 pages, ten sitemap URLs and missing-page metadata. **Zero Chromium journeys
ran.** These are local checks, not HTTP/layout/deployed-host acceptance.

The unchanged artifact qualifier **fails**: documents 317,310 bytes versus 20,000;
documents gzip 85,496 versus 10,000; total artifact 1,286,833 versus 1,140,000.
Its 44 files/202 references have no other findings, and artwork bytes match source.
JS/CSS/image/font and total-gzip ceilings pass. The aggregate ceilings predate
multi-page HTML; retain measured findings for C/final #37 with #52/#92, rather
than declaring full qualification green or silently changing limits.

Source hosted workflows all failed: CI 39947201969, dependency review 39947201941,
CodeQL 39947202162. No cause re-diagnosis, manual dispatch or gate change. Broader
Chromium/lint/CI/refactor qualification retains the approved #88 sequence.

**Next:** sync on B, then #91 C when selected; B's necessary raw-output checks do
not complete C acceptance. C/local-serving review coordinates with #57; actual
host/redirect/canonical-origin proof remains #89/#39. After #91, #60 is next in
#88. #90 contact/copy disposition and browser/manual acceptance remain open;
positive preview feedback is not blanket approval. No issue closure, merge,
deployment, provider request, paid order, real purchasing or spending occurred.

## Historical: public rendering #91 A prepared — 2026-10-23

Saved in [draft #95](https://github.com/egohygiene/egohygiene.io/pull/95).
A documentation source `f0342a0d52a52a11e3b4579124fa51b19d1a406d`, tree
`c2c024b7b6bcd017a4bfc3bfbf4baef1d4ed7880`, exactly matches local staging.
This follow-up records publication/evidence only. Validation passed: JSON, 257
relative links, 39 context targets, 42 pinned source hashes, 26 unique paths,
proposed 10/16 disposition and whitespace. Independent review corrections are
included. Issues #91/#88/#84 were updated and their exact bodies/open states read
back; A checkboxes mean deliverables prepared, not B implementation or approval.
Automatic A-source workflows all failed: CI 39926410428, dependency review
39926410433 and CodeQL 39926410517. No cause was re-diagnosed or gate changed.

Alan selected the next issue after the discovery-file discussion. Followed the
one-checkpoint agreement: A's source inventory, rendering choice and publication
rules are prepared; B/C have not started. Main is unchanged at
`07d25941ceeefa53089afa025b612c6aa54f36c4`. New branch `docs/public-rendering-91a`
is based on #94 head `2096c75d381a3027d6b133f2a873f432fe2057a3` (tree
`2a49c38b5997192fa3d79bed3f72383754fecf19`) and targets its
`docs/website-essentials-90a` branch. #94 already contains #87/#93 ancestry;
#87/#93/#94/#73 remain unmerged, with no integration or retarget in this checkpoint.

[ADR 0012](../architecture/decisions/0012-static-public-route-rendering.md) selects
one shared React Router route definition and a build-only Vite/React static adapter.
The [A receipt](../design/public-rendering-91a.md) and
[source-bound inventory](../design/reviews/public-rendering-91a/inventory.json)
record 26 successful current paths. Proposed output: meaningful HTML for all 26,
ten sitemap entries and 16 noindex pages for provisional policies, reserved
product gateways, the generic demo catalog and fictional details. Heartburst
remains a public artwork preview, independent of garment/purchase approval.
Catalog paths derive from the validated public projection in B, not this receipt.

B must resolve browser-singleton imports, effect-only metadata and deterministic
first hydration for theme, locale and URL filters. Preserve existing canonical
paths, catalog v3, curated artist/song views, preference behavior and purchase
guards. Corrected the older migration guide's stale v1 assertion; no schema changed.
The discovery discussion is captured with upstream owners; #91 reconciles existing
llms.txt/robots and the missing sitemap, not every proposed AI/discovery artifact.

This is documentation/evidence only. Source inventory uses code review and JSON
parsing, not a fresh catalog-runtime/build/browser pass. The recovered default Node
24.19.0 is below the required 24.21.0; no application command ran under it. B must
recover the pinned runtime. Refreshed #94 head CI 39876452521 and dependency review
39876452515 remain failed; prior source CodeQL failure is separately recorded.
No cause re-diagnosis, manual dispatch, gate change or hosted/local equivalence.

**Next:** sync on A, then implement B in this draft when selected. #91 stays open;
#90's contact/copy disposition and deferred browser/manual acceptance stay open.
Actual host behavior belongs to #89/#39, local Docker/status/MIME to #57, and final
integrated Chromium/engineering qualification to #37 with the approved #88 owners.
No new renderer, app behavior, dependency, artwork, catalog, product/provider
activation, merge, deployment, paid order or spending occurred.

## Historical: website essentials #90 C review prepared — 2026-10-22

Alan authorized checkpoint C. Main remains
`07d25941ceeefa53089afa025b612c6aa54f36c4`; drafts #87/#93/#94/#73 remain unmerged.
[PR #94](https://github.com/egohygiene/egohygiene.io/pull/94), branch
`docs/website-essentials-90a`, still targets `feat/store-readiness-38`. Its shared
readiness/roadmap ancestry is preserved; no further branch integration occurred.

C source `4ff01a760399cf0bfc2dff6570ae250d71c2a879`, tree
`bff27721791af1fb39eacd7fc8dc3d880732f9e3`, parent
`b83583887bfdf0950fe83e575708909eed02a3d9`, changes three files. The inherited
Privacy guarantee about all browser storage is narrowed to preference persistence.
The DOM route matrix covers all six information pages. Nine browser journeys are
authored in the existing `site.spec.ts`, already selected by the normal production
profile/final runner. No new framework, runner, dependency, CSS or catalog change.

Read the [C receipt](../design/website-essentials-90c.md) for the exact copy review,
source-bound message record, commands, artifacts and remaining acceptance. Local
passes: app and browser type profiles; 433 English messages / 10 namespaces;
54 focused tests / eight files; nine browser definitions discovered; normal build;
artifact scan of 16 files / 12 references / zero findings with approved artwork
bytes matching. Build/scanner ran at clean published C source. Runtime remains
Node 24.21.0 / pnpm 11.28.5. **Zero C Chromium/browser journeys executed.**
Source hosted failures: CI 39875866505, dependency 39875866514, CodeQL 39875866901.
No cause re-diagnosis, manual dispatch, gate changes or broad final profile run.

D1 retains existing About copy. D3 retains limited accessibility status with
actual #49/#70/#37 review pending. D4 retains provisional policy text, with actual
commerce/support facts in #38, organization/privacy/contacts in #9, rights in #59
and actual host behavior in #89. #91 receives the six-route rendering inventory;
#37/#49/#70 retain keyboard, readable-layout, native zoom and AT acceptance.

**Next:** sync on C and D2. Concrete proposal: retain public GitHub defect reports
during setup, and keep a private accessible website-feedback alternative as
explicit pre-launch work under #9. Alternatively Alan can supply a destination
approved for public display. This remains a proposal, not a completed contact
decision or factual-copy approval; do not close #90 on it. Engineering review is
prepared, while contact/copy disposition and deferred browser/manual acceptance
remain open. #91 A is next in the approved implementation sequence and has not
started. No issue closure, main merge, provider request, real product/language
activation, order, deployment or spending occurred.

## Historical: website essentials #90 B implemented — 2026-10-22

Alan selected continued work after A. Refreshed GitHub before editing. Main remains
`07d25941ceeefa53089afa025b612c6aa54f36c4`; #87, #93, #94 and older #73 remain
draft/unmerged. [Draft #94](https://github.com/egohygiene/egohygiene.io/pull/94),
branch `docs/website-essentials-90a`, now targets `feat/store-readiness-38` (#87).

Integration `9f8842553908fb339fa6c43691027a3d98954bac` combines A source
`a7d5e7062aa62cd09f5cf4299b8591ef04a4ffad` (including #93 history) with #87 head
`ba4cc9270ed8b0dd3ae9dd650400e4c67a2d20e6`, preserving dated continuity through
three documentation conflict resolutions. Its diff from #87 is documentation
only. This working-draft integration is not a PR merge into main.

Implementation source `6f5208d7abcd9882a63f4f157b525f584ce207dd`, tree
`12d1e3b7312fa0f393cd78d533247632d02dfa88`, adds `/help` and `/accessibility`,
footer/store-help/policy navigation and one shared public-feedback warning/link
component. Existing About and provisional Privacy/Terms copy is retained.
Catalog, artwork, providers and dependencies are unchanged. Read the
[B receipt](../design/website-essentials-90b.md) for behavior and evidence.

Local passes: one website app type profile; 433 English messages / 10 namespaces;
25 focused tests / six files; normal production build; artifact scan of 16 files /
12 references / zero findings, with approved Heartburst bytes matching. Pinned
runtime is Node 24.21.0 / pnpm 11.28.5. Unit checks cover the real route table and
shell in simulated DOM, including locale navigation and denied `localStorage`;
they do not establish browser, layout, keyboard, all-storage or AT acceptance.
Type/locale/unit checks preceded publication on the identical verified source
tree; build/scanner ran at the clean published implementation. The following
documentation-only commit records that evidence without changing application code.

Hosted source runs failed: CI 39863154582, dependency 39863154652 and
CodeQL 39863154631. No cause was re-diagnosed, gate disabled or workflow manually
dispatched. No Chromium, full lint/suite/CI repair or actual-provider/host test ran.

**Next:** sync, then #90 C. Review the actual copy and D1–D4 dispositions: existing
About retained; private website/accessibility feedback remains an explicit #90/#9
gap requiring reviewed disposition; accessibility proof stays #49/#70/#37; policy
facts stay #9/#59/#38/#89. Implementation authorization does not approve unknown
contacts or commercial terms. Include all six essentials routes in #91 and the
final Mac qualification. #91 has not started; #90 remains open. No issue closure,
main merge, real product/language/provider activation, order, deployment or spending.

## Historical: website essentials #90 A prepared — 2026-10-22

Alan selected forward progress after the approved roadmap update. Refreshed main
`07d25941ceeefa53089afa025b612c6aa54f36c4`, #90/#9/#88/#38 and all open PRs before
editing. Readiness #87 remains draft/unmerged at
`ba4cc9270ed8b0dd3ae9dd650400e4c67a2d20e6`; roadmap #93 remains draft/unmerged at
`c7eb41f3966e93e015868f81de128c9414f4cafd`; CI #73 remains draft/unmerged at
`725e021336fe6675e53d0a3374caf0b102627019`.

The [#90 A contract](../design/website-essentials-90a.md) inventories main and #87,
sets the bounded route/navigation/content ownership, and supplies concrete copy
for review. `/about` already covers purpose; preserve it and provisional
`/privacy`/`/terms`, and reuse #87's `/store/help`. Proposed B adds `/help` and
`/accessibility`, with footer links and a policy-draft index in Help. No duplicate
Story/Contact/Legal pages, schema, contact backend or framework migration is needed.

The copy is **proposed**, not maintainer-approved. D1–D4 track purpose wording,
public-only feedback/private contact, accessibility evidence and policy facts.
The GitHub route requires an account and must not receive private/order details.
An unavailable private alternative remains a recorded #90/#9 gap; it needs an
explicit reviewed disposition before #90 closes. Actual commerce facts stay #38.
Upstream Hygiene registry/ADR-0013 is proposed and Holon's reusable policy adapter
remains open; no organization-wide adoption is claimed.

This documentation-only checkpoint is based on #93, separate from #87's app
changes. B must include #87's foundation in its working draft and reconcile all
dated continuity records. No merge authority or completion is inferred. No
application routes/messages, assets, dependencies or purchase settings changed.

Documentation validation covers diff whitespace, links, pinned source paths,
context manifest and independent factual/scope review. Application/browser tests
were not run. Refreshed head runs all failed: #87 CI39824233656,
dependency39824233647/CodeQL39824233914; #93 CI39858002820,
dependency39858002819/CodeQL39858002998. No hosted cause was re-diagnosed, workflow
manually dispatched or gate changed. Prior local evidence stays at its recorded
revision and is not a new pass for this checkpoint.

**Next:** review A's copy and D1–D4, then select #90 B. Preserve the deferred final
Mac/Chromium/lint/CI pass under #37/#29/#52/#49/#70 and generated HTML work under
#91. #90/#9/#38 remain open. No merge, provider request, real product/language
activation, deployment, paid order or spending occurred.

## Historical: approved setup/product roadmap split — 2026-10-22

Alan approved the complete two-phase arrangement, including a bounded code cleanup
and compatible dependency upgrade pass, and asked to update it before continuing.
This checkpoint changes planning and continuity only. Main was refreshed at
`07d25941ceeefa53089afa025b612c6aa54f36c4`; no implementation PR is merged here.

[Roadmap #84](https://github.com/egohygiene/egohygiene.io/issues/84) remains the overall
entry point. [Setup parent #88](https://github.com/egohygiene/egohygiene.io/issues/88)
coordinates milestone [1 — Website/store foundation — ready to onboard products](https://github.com/egohygiene/egohygiene.io/milestone/1).
[Product parent #31](https://github.com/egohygiene/egohygiene.io/issues/31) coordinates
milestone [2 — Real products and launch](https://github.com/egohygiene/egohygiene.io/milestone/2).
[Audit index #47](https://github.com/egohygiene/egohygiene.io/issues/47) stays outside
either milestone. The [full approved map](../roadmaps/store-launch.md) accounts
for all 50 previously open issues plus the five new trackers #88–#92.

The setup execution order is **#90 → #91 → #60 → #50 → #49 → #53 → #56 → #59 →
#92 → #52 → #29 → #57 → #70 → #37**. Independent fixes can overlap with clear
ownership. #75/#61/#69/#34/#36/#51/#64/#65 need evidence-backed acceptance
reconciliation against delivered work and final checks, not automatic closure.
The final integrated lint/types/tests/Chromium/accessibility run belongs on Alan's
Mac, with Taskfile conveniences over the existing environment/qualification runners.

Scope transfers are explicit: #90 is bounded website information from broader #9;
#91 is current-route rendering from broader #22; #92 owns the bounded cleanup/
upgrade sweep. #29 retains CI/local baseline work while #89 receives actual host,
deployed deep-link and rollback obligations. #37 retains local qualification;
actual-provider/customer-policy evidence moves to #38 and deployed visitor/release
evidence to #89/#39. Remaining organization/content programs stay backlog.

**Open drafts:** [#87](https://github.com/egohygiene/egohygiene.io/pull/87), head
`ba4cc9270ed8b0dd3ae9dd650400e4c67a2d20e6`, contains readiness/disclosures and catalog
v3; it is unmerged. Its source is `902be39761f00d73e82ea08d55ff98bc05d8e7c5`;
read the [pinned receipt](https://github.com/egohygiene/egohygiene.io/blob/ba4cc9270ed8b0dd3ae9dd650400e4c67a2d20e6/docs/store/product-readiness-38.md)
before integration. [#73](https://github.com/egohygiene/egohygiene.io/pull/73), head
`725e021336fe6675e53d0a3374caf0b102627019`, remains the older CI draft to reconcile
under #29. Retained local evidence does not establish hosted CI success or
production/provider qualification; browser and hosted failures remain open.

**Verified planning state:** GitHub readback found 55 open issues: 23 in setup,
four in product/launch and 28 outside the milestones. #84 has exactly #88/#31;
#88 has the ordered 22 setup children; #31 retains closed #32/#33/#35 and open
#38/#39/#89. #9/#22/#63/#84 have no milestone. The milestone page also confirms
ten retained historical closures in setup and none in product/launch. All prior
issue bodies/history are retained. Repository continuity is saved separately in
a docs-only draft; its publication receipt is linked from #84 and #88.

**Next:** sync on the updated roadmap, review #87's integration status, then select
#90 checkpoint A. No new implementation, application test run, dependency update,
issue closure, merge, provider request, real product/language activation, order,
deployment or spending occurred. The setup finish line is software ready to
onboard real products; actual activation and launch follow under #31.

## Historical: #38 readiness / bounded #9 saved in draft #87 — 2026-10-22 UTC

Alan selected readiness preparation and customer disclosures after the ordered
merges. Refreshed main at `07d25941ceeefa53089afa025b612c6aa54f36c4`, issues
#38/#9/#84 and open PRs before editing. Only older CI draft #73 was still open.

[Draft #87](https://github.com/egohygiene/egohygiene.io/pull/87), branch
`feat/store-readiness-38`, targets main and remains unmerged. Source
`902be39761f00d73e82ea08d55ff98bc05d8e7c5`, tree
`64a3b39b231e66b4ea427be4a720e09fc573de9d`, implements catalog v3 reviewed readiness,
explicit adjacent migration, `/store/help`, reviewed policy/support links and
provisional privacy/terms boundaries. [ADR 0011](../architecture/decisions/0011-reviewed-product-readiness.md),
[onboarding workflow](../store/product-readiness.md) and
[receipt](../store/product-readiness-38.md) own details and exact evidence.

Missing/unreviewed/stale qualification cannot create a live link. The snapshot
binds route/product/variants, labels, artwork paths/revisions, price and customer
links; currentness is deterministic, not proof of current remote terms or rights.
V2 live data requires deliberate withdrawal/requalification rather than automatic
approval. All ten real entries are an exact non-live migration; routes stay empty,
providers disabled, artwork/curation unchanged and `.play()` merchandise empty.

Local: **138 catalog contracts + 74 focused components passed**, five type profiles,
locale/boundary checks, normal build and both isolated preview builds. Normal scan:
16 files / 12 references / zero findings, 959,716 raw / 582,378 gzip bytes; approved
Heartburst bytes match. Independent review findings were resolved. The updated
browser definitions were type-checked; **zero Chromium journeys executed**.

Automatic source dependency-review 39823530314 and CodeQL 39823530310 failed;
CI 39823529875 also failed at receipt refresh. No hosted cause was re-diagnosed,
manual dispatch or gate change. Local checks are not hosted/production qualification.
Chromium, broad lint/testing, unrelated refactoring and CI repair remain deferred.

**Next:** sync on #87, then select #22 bounded public HTML/metadata/canonical/sitemap.
After that, final #37 on Alan's machine with #29/#52/#49/#70 and useful Taskfile
wrappers over existing environment/qualification commands. Then actual product/
provider setup and release qualification. No merge, next-issue implementation,
real account/product/language activation, provider request, order, deployment or
spending occurred. #38 remains open for actual activation; #9 for wider canonical
organizational trust/profile/Holon/Relay/accessibility/privacy work. #37/#64/#65
retain their deferred browser/acceptance gaps. Do not close these from local passes.

## Historical: #83 → #85 → #86 merged; sync before readiness work — 2026-10-22

Alan explicitly authorized merging all three PRs in order and requested a sync
before the next work. Refreshed the live heads, bases, mergeability and hosted
statuses, then merged with ordinary merge commits and exact expected-head checks:

| PR | Reviewed head | Merge on main |
| --- | --- | --- |
| [#83](https://github.com/egohygiene/egohygiene.io/pull/83) | `8a6258a1011569ac6e531fc124ccb0766f986389` | `96243847f2e4a340081de880e4f288cc5c36339c` |
| [#85](https://github.com/egohygiene/egohygiene.io/pull/85) | `9b308a88df4446d54e0558ed35d5dd0f0bbee37e` | `5ff82ca05d5fa96e199adf6f90f8abe615a4567d` |
| [#86](https://github.com/egohygiene/egohygiene.io/pull/86) | `49ab71e167aeecc8ad93388a0882dd4460ccac80` | `bb367996a9ab36ffec29cc0fd5aee1b19d80268d` |

Retargeted #85 and #86 to main after their respective predecessors merged.
No source-head change or conflict resolution was necessary. All three GitHub PRs
read back as merged/closed. Integrated main's tree is exactly
`16be01e2d757c0d34ff804f854cf5eb7d774b353`, equal to the reviewed #86 head tree.
The following commit updates continuity only; it is not a new implementation or
fresh functional-test run. Earlier receipts retain their exact source revisions.

**Agreed sequence after this sync:**

1. #38 bounded readiness records/eligibility guards plus relevant #9 customer
   disclosures, using synthetic products before real account/artwork activation.
2. #22 bounded current-route public HTML, metadata, canonical URLs and sitemap.
3. Stop for Alan to run the integrated site/checks on his own machine. Use final
   #37 with #29/#52/#49/#70 to diagnose lint, compiler/tests, Chromium and CI issues,
   wrapping established commands in convenient Taskfile tasks. Local checks and
   actual hosted CI outcomes remain separate evidence.
4. Then plan the real product/provider setup, host qualification and #39 launch
   with the required concrete artwork/account/publication decisions.

Reuse `Taskfile.yml`, `scripts/store-environment.mjs` and
`scripts/qualify-store.mjs`; do not create a parallel test orchestrator. Existing
setup/build/preview/dev/tooling tasks remain available. The optional credential-
backed `fourthwall:check` is separate from ordinary local validation. No new task
wrappers were implemented during this merge-only checkpoint.

**Still open:** #64/#65 browser acceptance, final #37 qualification and hosted
failures. All three reviewed PR heads had failed CI/dependency-review/CodeQL runs.
Integrated-main automatic CI 39819588188 and CodeQL 39819588752 also failed.
No gate was bypassed/disabled, no workflow manually dispatched, and the merges do
not turn those results into passes. #34 remains open for acceptance reconciliation.
No next issue implementation, deployment, provider request, real product/language
activation, order or spending occurred. The next action is sync, then #38 readiness.

## Historical: #65 C implementation saved; browser acceptance deferred — 2026-10-22 UTC

Alan selected C after B. Recovered the pruned repository and refreshed GitHub:
#86 remained draft at `1d61e704c66e4d56bd264b9a0ce1603d034dbd2b`, #85 at
`9b308a88df4446d54e0558ed35d5dd0f0bbee37e`, #83 at
`8a6258a1011569ac6e531fc124ccb0766f986389`, main at
`6841b3a9ab20d3be68162da69500bdd7f2ba1ef7`. None was merged.

C source `729513f2fef60cb7dd967cb7dfe2dde8d5330d24`, tree `84fe4c62da7170b0b505213163972000ac5afcd3`,
is published in [draft #86](https://github.com/egohygiene/egohygiene.io/pull/86),
branch `feat/catalog-localization-65a`, still stacked on #85/#83. The remote tree
matches the tested staged source. Normal and isolated build-only checks ran at
the clean published revision; this following docs commit records evidence.

Read the [C receipt](../store/catalog-localization-65c.md),
[checks](../store/reviews/catalog-localization-65c/checks.json),
[build-only report](../store/reviews/catalog-localization-65c/build.json) and
[first-language checklist](../store/catalog-language-review.md). A reusable synthetic
French/regional/expanded fixture exercises missing/draft/stale fallback, Unicode
search, canonical collection/product navigation, client metadata, truthful USD
formatting and unchanged purchase mappings. Simulated DOM activation captures the
exact link without navigation. Seven browser journeys reuse the real app and
existing intercepted-handoff boundary; final #37's runner includes them.

Final focused passes: **18 contracts + 9 simulated DOM cases**, five type profiles,
runner syntax, normal build and isolated catalog build-only. Normal artifacts:
16 files, 12 references, zero findings; approved Heartburst bytes unchanged. The
isolated report explicitly records **zero completed browser journeys**. Independent
source review found no remaining blocker. The required test-helper split isolates
pure inputs from Node IO, preserving existing handoff APIs and checks; production
UI/schema/catalog/registry/providers/dependencies are unchanged.

**Deferred:** actual Chromium, captures, long-text/layout/accessibility acceptance,
broad lint/testing, unrelated refactoring and CI repair remain final #37/#29 work.
Source hosted CI 39804875457, dependency review 39804875576 and CodeQL
39804876445 failed; status only was refreshed. These are retained in the receipt; local results
are not hosted/browser/production qualification. No real locale or rights approval,
provider request, product activation, order, merge, deployment or spending occurred.
Unchanged variant mappings are not proof of selected-variant arrival at checkout.

**Next:** sync on C implementation, then select #38's bounded readiness preparation
with relevant #9 customer disclosures: reviewed activation records and synthetic
eligibility guards before real account/artwork/product activation. Then #22 public
rendering/metadata and final #37/#29/#52/#49/#70 validation/CI follow #84. #65 C,
#64 C and #37 retain deferred browser acceptance; #65/#34 remain open for review.
Merge the #83 → #85 → #86 draft stack only when explicitly instructed, reconciling
downstream bases after each merge. Real hosting/provider activation and #39 remain
separate authorization.

## Historical: #65 B implemented in draft #86 — 2026-10-21 UTC

Alan authorized continuing to B during the 2026-10-20 maintainer session. Recovered
the pruned checkout from GitHub and refreshed #65/#84, draft #86 at
`f7b7d7ec6d1b3a43e76e20afda6ed88dab9ddcfd`, draft #85 at
`9b308a88df4446d54e0558ed35d5dd0f0bbee37e`, draft #83 at
`8a6258a1011569ac6e531fc124ccb0766f986389`, and main at
`6841b3a9ab20d3be68162da69500bdd7f2ba1ef7`. None was merged. #86 remains on
`feat/catalog-localization-65a`, stacked on #85, which is stacked on #83.

Source `34a807ef173b2ddd547e9735ee344b6ffeba4514`, tree `3081417ada645b33e4976b8ffa8c5269a5204f1a`,
is published in [draft #86](https://github.com/egohygiene/egohygiene.io/pull/86).
The remote tree equals the tested staged source. Contract/consumer/type/message/
boundary checks ran before publication; builds/artifact checks ran at the published
source. This following docs commit records evidence. Read the
[B receipt](../store/catalog-localization-65b.md), [ADR 0010 refinement](../architecture/decisions/0010-versioned-catalog-localization.md)
and [authoring workflow](../store/catalog-authoring.md#catalog-translations-and-attribution).

The portable selector resolves current reviewed title/description/artwork/availability/
variant labels per field and returns actual languages. The existing site service
supplies selected content locale and explicit fallback chain, separately from
formatting locale. Canonical data stays unchanged for paths, relationships and
purchase validation. Cards/details/galleries/context/artist views and client metadata
use resolved presentation text. Unicode search covers displayed/fallback content
plus original creative-name aliases; unrelated translations and draft/stale copy
are excluded. Provider currency, amounts, variant IDs and exact destinations remain
unchanged; the isolated preview localizes its canonical heading only.

Focused local results: **116 catalog tests + 73 consumer/service tests**, three type
profiles, 15-module boundary, 377 messages/10 namespaces, normal/preview builds and
normal artifact checks passed (16 files, 12 references, zero findings). See
[checks](../store/reviews/catalog-localization-65b/checks.json) and
[artifacts](../store/reviews/catalog-localization-65b/artifacts.json). Independent
review found no remaining source blocker. Two early test-only expectations were
corrected (non-unique search sentinel and Intl nonbreaking whitespace); no weakened
gate or implementation workaround. Existing runtime/config-loader warnings remain.

**Deferred:** no Chromium, screenshots, broad lint/refactor, full qualification or
manual CI dispatch. Automatic source CI 39519493216, dependency review 39519493050
and CodeQL 39519493369 failed; status only was refreshed, with repairs deferred.
Hosted results are separately recorded in the receipt;
local passes are not hosted/browser/production qualification. Mixed-language
interpolated accessible names remain for actual accessibility review. English is
still the sole public locale; no real translation/product/rights claim, catalog
entry, provider route, dependency, deployment, order or spending changed.

**Next:** sync on B, then #65 C's reusable bilingual/pseudo catalog integration,
canonical metadata/link inputs, exact synthetic checkout handoff and first-language
review guidance. Actual Chromium execution stays deferred to final #37 with
#29/#52/#49/#70. Then #84 orders #38 plus relevant #9, #22, and the full final
validation/CI pass. Review and merge the #83 → #85 → #86 draft stack only when
explicitly instructed; reconcile downstream bases after each merge. #65/#34/#64/
#37 remain open. Hosting/provider activation and #39 are separate authorization.

## Historical: #65 A / #34 contract saved; final validation deferred — 2026-10-20 UTC

Alan explicitly moved Chromium execution/troubleshooting, unrelated refactoring,
repository-wide lint/testing and CI repair to the final phase and selected further
bounded implementation. [Roadmap #84](https://github.com/egohygiene/egohygiene.io/issues/84)
records the new order. Existing [#37](https://github.com/egohygiene/egohygiene.io/issues/37)
coordinates that final pass with #29/#52/#49/#70; no duplicate owner or disabled
gate was introduced. #64 C's authored journeys remain unrun and acceptance open.

Implemented #65 checkpoint A coordinated with #34 in
[draft #86](https://github.com/egohygiene/egohygiene.io/pull/86), branch
`feat/catalog-localization-65a`, stacked on unmerged draft #85 at
`9b308a88df4446d54e0558ed35d5dd0f0bbee37e`. #85 remains stacked on draft #83 at
`8a6258a1011569ac6e531fc124ccb0766f986389`; main remains
`6841b3a9ab20d3be68162da69500bdd7f2ba1ef7`. No merge was authorized.

Tested source `879af7ebf9ffafe5467da892aef2c0eb78e87055`, tree `f5855f7f768c4863a5a6b3149e83802637a901af`,
was published with an exact local/staged-tree comparison. Final focused checks
ran on that source before publication; the following documentation commit records
evidence. Strict catalog/entry v2 adds source language, inline reviewed translation
fields, stale-review diagnostics and separate creator/rights-holder references.
Public output excludes draft/stale translations. The explicit v1 migration and
non-overwriting CLI retain originals; all ten shipped entries preserve their old
fields, IDs, order, art and purchase state. Attribution remains unknown and no
real translation was added. See [ADR 0010](../architecture/decisions/0010-versioned-catalog-localization.md),
[checkpoint receipt](../store/catalog-localization-65a.md) and
[authoring policy](../store/catalog-authoring.md#schema-changes).

Focused local results: 104 catalog tests (24 new localization/migration contracts),
57 store/preview consumer tests in 10 files, app/tooling/domain/schema types, normal
build and 14-module boundary passed. A Vite emitted-file test proves draft/stale
translation markers absent from HTML/JS/JSON/source maps. Independent review's
undefined-only translation-field finding was fixed with a regression. Initial
fixture-version/default failures were corrected; an incorrect schema tsconfig path
was corrected without code/gate changes. [Exact evidence](../store/reviews/catalog-localization-65a/checks.json)
retains those attempts and scope. No Chromium, full qualification, broad lint or
manual hosted CI run occurred. Automatic source CI 39471602329, dependency review 39471602298 and CodeQL
39471602591 failed; causes were not re-diagnosed. Hosted failures are unresolved,
not qualified by local passes. Only source-level/browser-module compatibility is shown.

**Next:** sync on A, then #65 B: selected-language catalog rendering and Unicode
search, deterministic source fallback, provider-declared price formatting and
canonical metadata inputs using the existing #64 service. C follows with bounded
synthetic integration/authoring proof; actual browser execution stays with final
#37. After #65/#34, continue #38 plus relevant #9 readiness/disclosures, then #22
public rendering/metadata, then final lint/test/browser/CI review. Hosting/provider
activation and #39 remain separately authorized work. Review/merge the draft stack
only when instructed, reconciling each base after its parent changes. English is
still the only public locale; real artist selections are empty, providers disabled,
and no deployment, account change, real order or spending occurred.

## Historical: #64 C implementation saved; browser acceptance blocked — 2026-10-20 UTC

Alan explicitly selected checkpoint C. Its message-review tooling and authored
browser journeys are in [draft #85](https://github.com/egohygiene/egohygiene.io/pull/85),
branch `feat/locale-contract-64a`, still stacked on unmerged #83 at
`8a6258a1011569ac6e531fc124ccb0766f986389`. Main remains
`6841b3a9ab20d3be68162da69500bdd7f2ba1ef7`. No merge was authorized.

Tested source `4ad0dcb90c8190b5b151eb29a6f7cc72f7895444`, tree
`1e789c79674e3c19719fe83afccb5428ac55023b`, equals the published/local source;
final verification began clean. The checker validates 376 English messages in
10 namespaces, placeholders/plural families and explicit fallback. Deterministic
source/translation hashes detect stale human reviews; inventories cannot approve
a language. The existing host and simulated service tests use real app composition.
Ten locale browser journeys join the existing 35 layout cases. Read the
[C receipt](../store/locale-review-64c.md), [message workflow](../store/interface-message-workflow.md)
and [ADR 0009](../architecture/decisions/0009-single-locale-runtime.md).

Local passes: 15 message-review tests, 79 catalog/artifact contracts, 162 consumer
unit/component tests across 23 files, 3 semantic checks, 6 type profiles, 12-module
boundary, 12-file Biome, four syntax checks, normal/preview builds and artifact
guards (16 files/12 references/zero findings). Browser discovery listed 70 normal
and 6 preview cases only. An incorrect artifact output-directory invocation was
corrected without source/gate changes; both attempts are recorded. Independent
review's empty unknown-group finding was fixed and tested; no source blocker remains.
Exact [checks](../store/reviews/locale-review-64c/checks.json) and
[artifacts](../store/reviews/locale-review-64c/artifacts.json) are retained.

**C remains open:** Vite starts, but Chromium aborts before any page on denied
process-singleton `socket()` (`Operation not permitted`). The cloud browser cannot
reach the loopback server either. Zero browser cases or screenshots completed.
Types, discovery and simulated DOM checks are not browser/layout evidence; earlier
captures remain historical. Hosted source CI, dependency review and CodeQL failed;
CI stopped at repository formatting after installation. No gate was disabled.

**Next:** refresh GitHub, run the retained 35 layout + 10 locale journeys in a usable
Chromium environment, inspect captures and resolve actual failures. Then rerun the
16-step fresh-build qualification profile for normal/preview/handoff evidence.
Sync before coordinated #65/#34. Keep #64/#37 open. Review #83/#85 separately; merge
only when instructed and reconcile/retarget #85 after #83. English remains the sole
public locale, real artist selections remain empty and providers disabled. No
deployment, product/account activation, real provider contact or spending occurred.

## Historical: #64 B implemented in draft #85 — 2026-10-20 UTC

Alan explicitly selected checkpoint B. Implemented on `feat/locale-contract-64a`
in [draft #85](https://github.com/egohygiene/egohygiene.io/pull/85), still stacked
on unmerged #83 (`test/store-qualification-37`,
`8a6258a1011569ac6e531fc124ccb0766f986389`). Main remains
`6841b3a9ab20d3be68162da69500bdd7f2ba1ef7`. No merge authority was added.

Tested source `ec7bcc1629fd5261dddd2182597f10affadc9140`, tree
`665d4853f7b565b3584dbac48dd6f21ce862c17c`, equals the published/local source;
final verification began clean. One service now connects router URL/preference
selection to the existing translation provider, native language selector and
`html lang`/`dir`. Internal links retain selection; filters/hash and same-page
selector focus are preserved. Shell/store/detail/gallery/preview/error messages,
plurals, client metadata and locale formatting are connected. Only English is
public; catalog translations remain #65/#34. Read the [B receipt](../store/locale-service-64b.md)
and [ADR 0009 refinement](../architecture/decisions/0009-single-locale-runtime.md).

Local results: 143 unit/component tests in 22 files, 3 semantic component checks,
2 type profiles, 12-module boundary, 46-file Biome, normal/preview builds and
normal artifact guards (16 files/12 references/zero findings) passed. Two existing
Biome warnings and module-loader notices remain. Independent review has no
remaining blocker. Exact [checks](../store/reviews/locale-service-64b/checks.json)
and [artifact inventory](../store/reviews/locale-service-64b/artifacts.json) are retained.

**Browser limitation:** Chromium startup is denied `socket()` / `Operation not
permitted` before any page opens. No actual browser smoke, language navigation,
expanded/RTL layout, keyboard/touch or physical-device/AT journey was run for B.
Simulated router/remount tests are not browser evidence. Hosted source CI, dependency
review and CodeQL failed; CI stopped at repository formatting after installation.
Local results do not qualify hosting or commerce.

**Next:** sync on B, then select C: actual browser switching/fallback/denied-storage/
reload/history and expanded/RTL review using a usable browser, plus repeatable
message key/placeholder and source-change review. Reuse the existing qualification
host and service. #65/#34 and remaining #37 qualification follow. Review #83/#85
separately; merge only when instructed and retarget/reconcile #85 after #83.
Provider/purchase activation remains disabled; no deployment or spending occurred.

## Historical: native roadmap complete; #64 A in draft #85 — 2026-10-20 UTC

Alan approved using the browser to finish native sub-issue links and requested
further bounded progress while away. [Roadmap #84](https://github.com/egohygiene/egohygiene.io/issues/84)
now has direct children #31/#64/#65/#49/#70/#52/#9/#22/#29/#61/#69/#75/#51.
#31 retains its original eight native children #32–#39, including closed history.
The roadmap records the execution order separately from this hierarchy.

Implemented **#64 checkpoint A** in [draft #85](https://github.com/egohygiene/egohygiene.io/pull/85),
branch `feat/locale-contract-64a`, stacked on #83's `test/store-qualification-37`
at `8a6258a1011569ac6e531fc124ccb0766f986389`. Main remains
`6841b3a9ab20d3be68162da69500bdd7f2ba1ef7`; #83 and #85 remain draft/unmerged.

Tested source `bd217fed480fbc6124ad4bf0e23865605c8ef0c7`, tree
`2bf0ba9db2b66da881bc4e61168083179c2d5070`, matches the published/local tree.
The final focused run began clean. Delivered: validated locale registry and
source-last fallback, safe translation fallback, named text interpolation,
cardinal plurals, cached Intl formatters, English-only app registration and pure
URL/preference helpers that tolerate storage denial. No second runtime or
catalog/schema/provider/dependency change. [ADR 0009](../architecture/decisions/0009-single-locale-runtime.md)
records the contract; [receipt](../store/locale-contract-64a.md) and
[commands/results](../store/reviews/locale-contract-64a/checks.json) retain evidence.

Fresh local passes: 128 tests across 19 locale/shell/store/preview files, app and
i18n package types, 12-module portable boundary, 11-file Biome, normal build and
artifact guards (16 files/12 references/zero findings). One informational bracket
key suggestion and existing module-loader notices remain. The artifact command's
initial output-path rejection was corrected without a source/gate change and is
recorded. Independent source review found no blocker. Browser/assistive-technology/
physical-device/provider journeys were not rerun for this contract checkpoint.

At the tested source, hosted CI, dependency review and CodeQL failed. CI passed
installation then failed formatting and skipped downstream validation. Local
passes are not hosted/production qualification. English remains the only public
locale; real artist selections are empty and provider/purchase activation stays
disabled. No deployment, account change, order or spending occurred.

**Next:** review #83 (including provisional budgets) and stacked #85. Merge only
when instructed; reconcile/retarget #85 after #83 if merging. Continue #64 B with
the accessible language control and the single provider's browser/router state,
`html lang`/`dir`, navigation preservation and remaining interface messages; C
adds actual locale/fallback/denied-storage browser journeys and message review
checks. #65/#34 catalog migration and final #37 qualification follow. No real
second public language is selected by engineering fixtures.

## Historical: remaining work saved in roadmap #84 — 2026-10-19 UTC

Alan requested one roadmap capturing the next issues, their order and discussion
notes. [Roadmap #84](https://github.com/egohygiene/egohygiene.io/issues/84) now
records review of draft #83, then #64, coordinated #65/#34, remaining local #37
qualification with #49/#70/#52, #38 readiness with the applicable #9 disclosures,
#22/#29 release preparation, and final #37/#39 host/product/launch evidence.
It also records provisional size budgets, local/hosted evidence limits,
reconciliation of #36/#61/#69/#75/#51, deferred work and the product boundaries.

The linked checklist is saved. **Native hierarchy linking remains pending:**
the available GitHub connector lacks a sub-issue mutation. The intended structure
preserves #31's existing #32–#39 children and nests #31 under #84; the remaining
owners become direct children after refreshing their parent relationships.
Browser fallback requires approval under the browser tool's instructions.

Refreshed main remains `6841b3a9ab20d3be68162da69500bdd7f2ba1ef7`; draft #83 was
at `60ff62f060fe2fa4cb461bee21942f49aa59b1a2` before this documentation-only update
on `test/store-qualification-37`. No new implementation, merge, deployment,
provider activation or test run is part of this planning checkpoint. The
qualification evidence below remains pinned to its tested implementation.

**Next:** finish native hierarchy linking, then review #83 and select the first
bounded #64 checkpoint with Alan. Do not close #37 before its outstanding
acceptance is evidenced or explicitly rescoped. See the
[roadmap receipt](provenance.md#remaining-work-roadmap--2026-10-19-utc).

## Historical: #37 local qualification complete in draft #83 — 2026-10-19 UTC

Alan authorized merging #82 and continuing #37 toward completion. #82 merged at
`6841b3a9ab20d3be68162da69500bdd7f2ba1ef7`. The next local qualification pass is
complete in [draft PR #83](https://github.com/egohygiene/egohygiene.io/pull/83),
branch `test/store-qualification-37`, based on that merge. #83 is unmerged;
#37 remains open for explicit upstream and qualification dependencies.

Tested implementation: `5e148843998a44ce7c7923c0fd27cf944dce5187`, tree
`01bfbe2568bfab4470e7f967b0e4e5128107f373`, identical to local source. Its complete
13-step `node scripts/qualify-store.mjs` run began clean and passed. This following
commit records evidence/docs only. Read the [review receipt](../store/qualification-37.md),
[exact commands/results](../store/reviews/qualification-37/checks.json),
[browser cases/contrast samples](../store/reviews/qualification-37/browser.json)
and [artifact inventory](../store/reviews/qualification-37/production-artifact.json).

Delivered: required fresh builds, explicit selected browser types, shell/metadata
journeys, measured text/focus contrast, forced colors, #70 reference/breakpoint
widths, separate CSS text enlargement/reflow, regional synthetic interactions and
artifact/credential-pattern/reference/size checks. Shared CSS fixes foreground
focus outlines and badge text, plus reduced-motion buttons/spinners. The real
catalog, schemas, public art, providers, dependencies and canonical routes remain
unchanged. Existing #54/#55/#62, Fourthwall and intercepted handoff work is reused.

Fresh passes: 79 catalog/artifact contracts, 92 focused units, three semantic
component checks, four type profiles, the 12-module import boundary, 70 production
browser cases, six preview cases, handoff baseline/two journeys, and 35 synthetic
layout/interaction/motion cases. Artifact scan: 16 files, 12 local references,
zero findings. Selected captures were inspected. Environment: Node 24.21.0,
pnpm 11.28.5, Playwright 1.62.1, Chrome for Testing 155.0.8059.84. This is local
Chromium evidence, not native zoom, screen-reader or physical-device certification.

**Next:** review #83 and the concrete proposed bundle-size ceilings with Alan.
To finish #37 as written, the missing #64 locale/fallback contract and coordinated
#65/#34 catalog translation/version migration need implementation and resulting
journey fixtures. #37 also retains unsupported-environment and later deployed-host
checks; #22/#29 own crawler/host work. No arbitrary version bump or pretend
translation was introduced to close a checkbox. #38 real-provider readiness is
still unstarted and separate. Broader #49/#52/#70 issues remain open.

Hosted CI, dependency review and CodeQL failed at the tested source head. CI's
format step failed and later stages were skipped; local passes do not make these
hosted gates green. No gate change or manual dispatch. Nine provider placeholders
remain disabled, real checkout routes empty and real `.play()` selections empty.
No actual provider contact, order, deployment or commerce activation occurred.

## Historical: #37 bounded slice complete, review pending — 2026-10-19 UTC

Alan authorized checkpoint 3 and asked that the draft include everything.
All three checkpoints of the **bounded intercepted-checkout testing slice** are
complete in [draft PR #82](https://github.com/egohygiene/egohygiene.io/pull/82),
branch `test/checkout-handoff-37a`. The PR is unmerged; #37 remains open because
its broader qualification scope is not complete. No merge or next-issue start
was included in this instruction.

Refreshed main: `1a0a3f9caa6bfb111ffff017dbb0155729a3a068`. Tested PR head:
`89d33e49eca49530645042930df92373daf33a84`, tree
`4083c3b8e5a462e145d78383c547f010e93a83f8`. No code fix was needed; this following
update adds evidence/docs only. Read the [closeout receipt](../store/checkout-handoff-37c.md),
[check inventory](../store/reviews/checkout-handoff-37c/checks.json) and
[production artifact manifest](../store/reviews/checkout-handoff-37c/production-artifact.json).
The [ledger](provenance.md#checkout-handoff-37-checkpoint-3--2026-10-19-utc)
records authority and exact scope. UTC date is October 19; Alan's local date was
October 18 in America/New_York.

Fresh local passes: 73 catalog tests, 55 focused units across 10 files, all three
typechecks, 12-module import boundary, 31 normal-browser cases, six isolated
preview cases, and the handoff baseline/two native keyboard-touch journeys.
Both builds pass. Normal output has no handoff fixtures or preview-only routes:
16 files hashed, eight text files scanned, 10 excluded markers absent and three
public controls present. Reviewed captures are linked in the receipt. Seven
source/config files pass scoped Biome. No new defect was found in these checks.

Chrome for Testing 155.0.8059.84/Playwright 1.62.1 is the actual browser environment.
The real catalog, runtime UI, public artwork, schemas, dependencies and provider
configuration remain unchanged. Nine providers are disabled and checkout routes
are empty. Local passes do not imply hosted success: CI, CodeQL and dependency
review all failed at the tested head; no gate was changed or manually dispatched.

**Next:** review/accept the complete draft with Alan, then merge if instructed.
After that, propose the bounded #38 readiness-preparation slice. #38 has not
started. Broader #37 gaps (host, performance budgets, wider accessibility/device/
locale coverage, migration cases when needed, actual provider qualification)
remain explicit. No deployment, actual provider contact or purchase activation.

## Historical: #37 checkpoint 2 review — 2026-10-18 UTC

Alan authorized continuing checkpoint 2 after the fixture/interception sync.
Delivered in the same [draft PR #82](https://github.com/egohygiene/egohygiene.io/pull/82),
branch `test/checkout-handoff-37a`. Refreshed main remained
`1a0a3f9caa6bfb111ffff017dbb0155729a3a068`; the starting PR head was
`c9976ca548f629b012297346f00e73ac78a21dee`. Verified implementation:
`e90e9b65b54a7365b6668802d8a984ee392be837`, tree
`55f71d7a2e76ab29b7eb5a801eecd070287e8ce2`, matching the local staged tree.
Read the [journey receipt](../store/checkout-handoff-37b.md),
[report and captures](../store/reviews/checkout-handoff-37b/journeys.json), and
[continuity record](provenance.md#checkout-handoff-37-checkpoint-2--2026-10-18-utc).

Desktop Tab/Enter and mobile touch emulation activate the actual product link,
reload the locally intercepted destination, return with Back, reload the original
product and activate again. Each scenario makes exactly three intercepted
requests, stays in one tab, and preserves preview/unavailable guards through real
SPA links and reload. No unexpected requests, WebSockets or page errors occur.
Both viewports fit without horizontal overflow. Final captures show visible
desktop focus and a readable mobile action/disclosure. A missing-logo fixture
gap was corrected by copying the existing public logo into the temporary build.
No application, catalog, artwork, dependency or provider configuration changed.

Fresh checks: both browser journeys and the earlier boundary baseline pass,
plus six focused Node fixture/guard tests, catalog/tooling types, scoped Biome
and diff checks. The full 73-test catalog run, app/domain typechecks and normal
build exclusion evidence remain checkpoint 1 results, not fresh checkpoint 2
claims. All three hosted workflows at both the starting PR head and verified source
head failed; hosted results remain separate and no gate was disabled.

**Next:** sync with Alan before checkpoint 3's focused regression and production
artifact closeout. #82 stays draft/unmerged and #37 stays open; broader #37 and
real-provider qualification are not complete. #38 readiness preparation remains
proposed. No real provider, order, purchase activation or deployment occurred.

## Historical: #37 checkpoint 1 review — 2026-10-18 UTC

Alan selected the next checkpoint and requested a sync afterward. Delivered
**checkpoint 1 only** in [draft PR #82](https://github.com/egohygiene/egohygiene.io/pull/82),
branch `test/checkout-handoff-37a`, based on refreshed main
`1a0a3f9caa6bfb111ffff017dbb0155729a3a068`. Verified source:
`2a91b2b02edb606fe594a65784ac7f5eb798173e`, tree
`58ac9598a1770e29d570cfe020feffd187219102`; the published tree matches local source.
Read the [fixture/boundary receipt](../store/checkout-handoff-37a.md) and
[machine-readable baseline](../store/reviews/checkout-handoff-37a/baseline.json).

A usable Chrome for Testing 155.0.8059.84 now runs through the existing executable
override. Temporary fictional live/preview/unavailable products reuse the actual
website and catalog adapter; a draft sentinel stays out of the public artifact.
The exact fictional destination is served locally. Other external requests,
non-GET requests, WebSockets and loopback redirects are blocked; service workers
are disabled in the isolated browser context. Normal catalog, artwork, provider
configuration, runtime application and dependencies are unchanged.

Local evidence: all 73 catalog tests, app/catalog/domain types, normal build,
normal-artifact fixture exclusion, scoped Biome and diff checks pass. The browser
baseline renders three states, decodes the test swatch, fulfills one exact direct
navigation and denies four probes, with no page errors or unexpected WebSockets.
Independent review found no remaining blocking issue. These are local results;
no hosted CI success or actual provider qualification is inferred. At source
head `2a91b2b`, hosted CodeQL and dependency review reported failure while CI
was running; see the linked ledger for run URLs.

**Next:** sync with Alan before checkpoint 2: activate the actual product link,
exercise desktop keyboard/mobile tap and Back/reload against this boundary.
Checkpoint 3 remains the focused regression/evidence closeout. #37 stays open;
this draft is unmerged. #38 readiness preparation remains proposed. Nothing was
deployed or activated for purchase; no real provider was contacted by the tests.
See the [continuity record](provenance.md#checkout-handoff-37-checkpoint-1--2026-10-18-utc).

## Historical: #54 merged; #37 scope discussion — 2026-10-18 UTC

Alan authorized merging [PR #81](https://github.com/egohygiene/egohygiene.io/pull/81)
and returning to explain the next issue. Normal merge:
`28a2ed2d712becf1513d1bd3d6190502db876a69`, from reconciled head
`ca833b227168a5e4bb5b748984be7ad4847d4b7f`. GitHub confirms #81 merged and
[#54](https://github.com/egohygiene/egohygiene.io/issues/54) closed as completed.
Main's concurrent #80 four-digit decision-label migration was preserved; only
the two continuity documents required conflict resolution. Application code is
unchanged from the verified #54 implementation. The 67 catalog/55 focused unit
passes remain the recorded local evidence; browser-download and hosted-CI limits
remain. No application checks were rerun for documentation reconciliation.

**Proposed next:** a bounded [#37](https://github.com/egohygiene/egohygiene.io/issues/37)
checkout-handoff browser slice. Existing coverage already includes browsing,
reload/history, keyboard/mobile, failed images and non-purchasable states. The
Fourthwall tryout remains an inert variant/quantity summary; live product UI is
a plain link to the reviewed provider product page. Its synthetic live link is
covered in JSDOM but has not been activated in the browser suite.

1. Establish a usable local browser and isolated synthetic live/preview/unavailable
   fixtures with strict external-request interception and exact URL expectations.
2. Exercise real product UI → intercepted provider destination → Back/reload with
   desktop keyboard and mobile tap coverage, preserving non-purchase guards.
3. Run focused regressions and normal-build fixture-exclusion checks; save exact
   evidence/limits and a draft PR, then sync. Reuse the existing #61/#62 work.

This would advance #37, not complete its broader qualification or validate actual
provider checkout, variants, shipping/tax, fulfillment or print quality. Provider
readiness preparation remains the following #38 proposal; no real product is
selected or activated by this plan. **No #37 implementation has started.** Return
to Alan for selection; each new checkpoint should retain a reviewable sync.
See the [merge receipt](provenance.md#accepted-54-merge-and-37-scope-discussion--2026-10-18-utc).

## Historical: #54 artwork ordering review — 2026-10-18 UTC

Alan authorized merging [PR #79](https://github.com/egohygiene/egohygiene.io/pull/79)
and starting [#54](https://github.com/egohygiene/egohygiene.io/issues/54). The normal
merge completed at `988b3598c7acaa2cfbd60ecb225e557137c10713`, from reviewed head
`5b87b2d2f741e93505623db10f1f71d00db9cabc`; GitHub main was read back at the merge.
All three hosted workflows at the reviewed head reported failure. The audit's
recorded local evidence remains local; no gate or provider setting changed.

Branch `fix/design-order-54` starts from that merge. Checkpoint A defines explicit
`designIds` order followed, for collections, by `productIds` order and each
product's design order, keeping the first occurrence of each design. No cover
field or schema migration is needed. Read the [#54 receipt](../store/design-order-54.md)
and [portable-domain decision](../architecture/decisions/0005-portable-store-domain.md#artwork-reference-order--54).

A/B/C are now delivered in [draft PR #81](https://github.com/egohygiene/egohygiene.io/pull/81).
Verified implementation: `24d27ee31a72414dc7168ef5e2acd60e37b62ceb`, tree
`d027e73fbc2e5d824cf9314337b6eb4b8aeef933`. The portable selector resolves references
in declared order; actual card/page/gallery consumers pass six original/reversed
catalog permutations without runtime UI changes. Real filename-renaming tests
prove cover order is independent of discovery. Existing IDs, catalog content,
visibility and purchase validation remain intact.

Local evidence: 67 catalog tests, 55 focused units, all three typechecks, normal
build and 12-module boundary guard pass. Independent review found no blocking
issue. Browser execution was blocked by an invalid/truncated Chromium download;
no fresh browser/layout evidence is claimed. At the source head, hosted CodeQL
and dependency review failed while CI was running; no hosted pass is inferred.
See the receipt for exact scope and limits.

**Next:** sync with Alan on #54; draft #81 remains unmerged and #54 remains open.
Merge and #37/#38 selection await instruction. No deployment or purchases.

## Historical: four-digit decision-label migration — 2026-10-18 UTC

The maintainer authorized the bounded org numbering migration in [Hygiene #73](https://github.com/egohygiene/hygiene/issues/73). Default branch includes the independent #79 schema-audit merge at `988b3598c7acaa2cfbd60ecb225e557137c10713`. Its earlier open/draft checkpoint below is historical. Four inline labels and current links are padded; the per-record map is in root DECISIONS.md. The distinct implementation sequence already uses four-digit filenames. Decision content, lifecycle, storefront implementation and the pending selection below remain unchanged. Inverse decision-body comparison and documentation link/JSON/diff checks passed. Application tests were not rerun for this documentation change. No deployment or commerce activation is claimed.

## Historical: bounded schema audit review — 2026-10-18 UTC

Alan requested a quick schema audit and appropriate robustness upgrades before
continuing the roadmap. This selects a bounded #34 slice, not #54 implementation
or live-product activation. Branch: `fix/catalog-schema-audit-34`, based on main
`d8cf7e8e1825de7241d5ccecb69685e17686a75d`. Verified implementation:
`57ffa8befabbce6f0f9dc51190a2dc1273380c26`; its Git tree matches tested local source.
Read the [audit receipt](../store/schema-audit-34.md) for scope and exact checks.
Review checkpoint: [draft PR #79](https://github.com/egohygiene/egohygiene.io/pull/79),
open and unmerged. Initial publication includes documentation commit
`ded87d26e2ce7f7182728f2d57c5123adbd6d3e4`; this receipt adds no runtime changes.

A strict runtime catalog envelope now rejects unknown/missing versions and
unexpected fields before public projection or live action creation. Its type
is inferred from that schema. Existing relationship/artwork/variant guards and
non-live disabled actions remain intact. One stale Fourthwall unit fixture now
includes the existing locale provider; runtime presentation did not change.
Optional metadata was deferred until a concrete consumer requires it. All current
version-1 content, empty artist selections, disabled providers and routes remain
unchanged. #34 still owns attribution and a justified migration; no version bump.

Local evidence: 62 catalog cases, 49 focused unit cases, app/catalog/domain
types, normal/isolated builds and the 12-module import guard pass. Browser suites
were not rerun for this schema-only runtime change. Hosted checks are separate
and no new hosted success is claimed; existing #29/#73 failures remain visible.

**Next:** review this draft checkpoint with Alan; do not merge or start #54 until
instructed. The proposed sequence remains #54 ordering, bounded #37 intercepted
handoff coverage, then #38 readiness preparation. Publication is recorded in
the [ledger](provenance.md#catalog-schema-audit--2026-10-18-utc).

## Historical #62 merge and next selection — 2026-10-17 UTC

Alan authorized merging [PR #78](https://github.com/egohygiene/egohygiene.io/pull/78)
and returning to plan the next issue. GitHub confirmed the normal merge at
13:34 UTC: `71449947a2ff67ac87a512dbd8c8a11dead941fc`, from reviewed head
`f4bc59c43e194d492ea32c7bd75dacb47cd51c02` on `feat/storefront-checkpoint-62a`.
Main was read back at that merge. [#62](https://github.com/egohygiene/egohygiene.io/issues/62)
is closed as completed; A/B/C are accepted. This documentation receipt follows
the merge and does not change application code. Refresh live refs before resuming.

The recorded C local build/type/unit/browser/layout checks below remain the
implementation evidence; they were not rerun for a status-only update. At the
final PR head, hosted `validate` stopped at 27 repository formatting errors,
before tests; `dependency-review` reported unsupported repository/dependency
graph configuration. No settings or protections changed. See the
[merge receipt](provenance.md#accepted-62-merge-and-next-work-proposal--2026-10-17-utc)
for exact logs and commits. Nothing was deployed or activated for purchase.

**Proposed next: [#54 — declared cover/artwork order](https://github.com/egohygiene/egohygiene.io/issues/54).**
The current portable selector collects reference IDs into a set, then returns
designs in global catalog order, which can silently change the first cover.
This is a bounded part of #36 and needs no real artwork or paid services.

1. Define precedence: explicit `designIds` order, then collection `productIds`
   order and each product's design order, with stable deduplication.
2. Implement once in the portable selector, preserving visibility, validation,
   canonical identities and existing single-design behavior.
3. Verify cards/galleries and collection fallbacks with reversed input and
   multiple-design fixtures; save local evidence and a draft PR checkpoint.

After that, propose #37's isolated hosted-handoff browser coverage using existing
route/artwork/variant guards, then #38's provider-readiness contract preparation.
The separate readiness record is still proposed, not an existing guard. Reuse
the delivered #61 preview and #62 journey/layout work. No next-issue code has
been started; return to Alan for selection before implementing this proposal.

The dated sections below preserve historical authority and evidence; their
draft/unmerged instructions are superseded by this accepted merge receipt.

## Historical #62 checkpoint C — 2026-10-17 UTC

The maintainer requested the last checkpoint after B. Complete C in
[draft PR #78](https://github.com/egohygiene/egohygiene.io/pull/78), keeping branch
`feat/storefront-checkpoint-62a`, then return for a sync. No merge, deployment,
new artwork or live-provider activation is part of this instruction. Starting
PR head: `2c047489a1a4b583d83a135d5de7f4241773bd6f`; refreshed main:
`e52e4654fa826c7d66f47e03bc17de07fc977c2c`. Verified implementation:
`1e784ee9a0afdc228457e63714becd69a94b97c7`; all 23 published file hashes match the
reviewed local source/captures. This following receipt changes documentation only.

Read the [final review](../design/storefront-62c.md) and
[content workflow](../store/storefront-content-workflow.md). The existing A/B
architecture and public content are preserved. C supplies the remaining bounded
journey tests, empty-collection/multi-artist return coverage, purchase UI checks,
failed-image recovery, forward history, touch paths, and repeatable long-copy/RTL
layout qualification. The synthetic host is under `tests/` and is not an app
entry point. No supported locale or real artist merchandise was invented.

The public `.play()` selections are still empty; heartburst remains Incompris
artwork with no artist/song assignment or garment. The normal public catalog has
10 records (8 browsable) and 3 fictional non-purchasable products. The isolated
Demo artist preview demonstrates populated standalone/song/overlap browsing.
The content workflow explains how approved real additions can replace these
empty states without duplicate identities, new pages or provider activation.

Local verification passes: normal/isolated builds, app/catalog/domain types,
55 catalog tests, 46 focused unit tests, 31 production and six preview browser
journeys, 32 synthetic layout cases (320/390/820/1440 widths, expanded/RTL copy),
eight featured-row keyboard checks and the 12-module portable boundary. Four
inspected capture hashes and actual Chromium 138 details are in the final review;
touch/layout emulation is not physical-device or supported-locale qualification.
Hosted CI at the
starting B head still reported failed `validate` and `dependency-review` checks;
no gate was disabled and no hosted success is inferred from local passes. No
package or lockfile changes were needed.

**Next action:** sync with Alan on the complete A/B/C result. PR #78 remains
unmerged and #62 remains open for acceptance/merge review. Refresh both before
resuming; do not automatically start another roadmap item. Broader browser/device,
accessibility and translation qualification, product options and real checkout
remain in their existing issues. The dated sections below preserve prior
checkpoint authority and evidence, not current instructions.

## Historical #62 checkpoint B — 2026-10-17 UTC

After the checkpoint A sync, the maintainer requested **checkpoint 2/B**. Extend
[draft PR #78](https://github.com/egohygiene/egohygiene.io/pull/78), on
`feat/storefront-checkpoint-62a`, and **pause before checkpoint C**. The PR remains
open, draft and unmerged. Verified implementation:
`983b8bd15ec35896acda04ff1cbad861b2748d94`; all 40 published file hashes match the
reviewed local source/screenshots. This following receipt changes documentation only.
Starting remote head: `9bec5be66a17e716c325b7940ff2cf66b103e792`; main remains
`e52e4654fa826c7d66f47e03bc17de07fc977c2c`. Refresh live GitHub state before resuming.

Read the [checkpoint B review](../design/storefront-62b.md) and
[ADR 0008 extension](../architecture/decisions/0008-curated-storefront-views.md).
Incompris now leads to `/store/incompris/artists/play`. Reusable artist views
separate **Standalone & worlds** from **Shop by song**, with URL-backed search,
view changes, direct links and return navigation. Song cards reuse canonical
`/store/collections/:slug` destinations; overlapping selections reuse the same
products. Curation v1 accepts optional/defaulted artist selections without
changing catalog v1 or inferring authorship from placement.

The public `.play()` context has empty selections. Heartburst remains unassigned
to an artist/song and has no garment. The isolated local preview has a clearly
fictional Demo artist and reuses existing public demo records to prove populated
standalone/song/overlap flows. No private source, artwork, song catalog import,
provider route or purchase state changed. Normal builds exclude the additional
preview fixture and route. There are 10 public catalog records, 8 browsable;
three fictional products retain disabled purchase states.

Local verification passes: normal/isolated builds, app/catalog/domain types,
55 catalog tests, 40 focused unit tests, 27 production and five preview browser
journeys, and the 12-module portable boundary. Three inspected captures and
bounded coverage are recorded in the review. Hosted CI, live routing and commerce
qualification are not claimed.
No dependency/lockfile, hosting, account or paid service changed. The broader
checkpoint C checklist remains open even where B includes useful focused tests
and authoring notes.

**Next action:** sync with Alan on checkpoint B using the normal empty `.play()`
page and the populated fictional preview. Await the next instruction before C,
merge, deployment or real content/provider activation. Do not restart the A/B
foundation or automatically resume unrelated hosted-CI work. The dated sections
below retain earlier instructions as historical evidence, not current authority.

## Historical #62 checkpoint A — 2026-10-17 UTC

The maintainer approved the Ego Hygiene → Incompris → artist hierarchy and the
three checkpoints in [#62](https://github.com/egohygiene/egohygiene.io/issues/62),
then requested **checkpoint A only**, a draft PR, and a sync **before B**.
Branch: `feat/storefront-checkpoint-62a`. [Draft PR #78](https://github.com/egohygiene/egohygiene.io/pull/78) is open and unmerged, based on
`main`. Verified implementation: `b320b7af555d2408ce0b75dff4d4b5bc4fa44e5e`. GitHub comparison
confirmed all 43 published file hashes match the reviewed source/screenshots.
Receipt-only follow-up changes documentation; it does not change application code.
Do not infer merge or hosted CI success from the local checks.

Local checks pass: production build, app/catalog/domain types, 47 catalog tests,
28 focused unit tests, all 23 store browser journeys, five new browser cases
rerun after the final UI rebuild, and the 11-module portable boundary. The review
contains four inspected production screenshots and bounded expanded/RTL fixture
evidence. No physical-device, Safari, screen-reader or live-provider qualification
is claimed.

The implementation adds a curated Ego Hygiene shop, selected Incompris feature
row, and `/store/incompris` collection. The existing generic browser remains at
`/store/catalog` with old filtered/anchor links preserved. A strict versioned
editorial manifest selects public canonical IDs without changing catalog schema,
artist/song attribution, products, checkout routes or providers. Heartburst is
an artwork preview with no garment attached; Ego Hygiene merchandise is upcoming.
Read the [review/authoring guide](../design/storefront-62a.md) and
[ADR 0008](../architecture/decisions/0008-curated-storefront-views.md).

Refreshed starting main: `e52e4654fa826c7d66f47e03bc17de07fc977c2c`, the confirmed
merge of landing PR #77. Ownership #76 and store #34 were already merged (receipts
below). The source checkout was exported from verified main tree
`a647d8fdff8b85c14cd02ed7b42e05d7a57d7c20` before edits.

**Next action:** review checkpoint A with Alan. Do not begin checkpoint B
(`/store/incompris/artists/play`, Shop by song, stable song links) or checkpoint C's
broader qualification until selected. No new artwork, real provider, purchase,
deployment, account, paid CI or repository consolidation is part of this slice.


## Historical pause before #62 — 2026-10-17 UTC

The maintainer authorized merging the ownership and landing PRs, then returning
for a discussion of #62 **before any implementation**. Functional setup is the
priority; visual polish can be revisited later. This is not authorization to
start the next roadmap slice or add designs.

Confirmed ownership merges:

- [Website #76](https://github.com/egohygiene/egohygiene.io/pull/76):
  `08174a9ce39dfd3f2be806181b20153e94642e6a`.
- [Store #34](https://github.com/egohygiene/store/pull/34):
  `13279f96491d3dad49d9d6ebf558404eccc8103f`.

[Landing PR #77](https://github.com/egohygiene/egohygiene.io/pull/77) has been
retargeted from the ownership branch to `main` and carries this handoff for its
authorized merge. Its live PR record supplies the final merge receipt; refresh
that status before resuming. Application implementation remains
`dae9ba8b0318b1975ca8969072821ebdf93d7e9d`; later commits update context and JSON
formatting only. Existing local checks and screenshots are recorded below and
in the [review document](../design/landing-shell-35.md). No deployment or real
product was activated. Hosted checks still report failures; no checks or
protection settings were disabled to merge.

**Next conversation:** define #62's functional scope using the existing routes
and catalog. Proposed entries are World showcase (standalone designs/characters)
and Shop by song (stable song destinations for SoundCloud links). Discuss entry
labels, where each page lives, and the first complete browse-to-product example.
Preserve optional song associations and shared design/product identities. The
existing browsing/gallery/preview foundation is already implemented; do not
restart it. No #62 source changes have been made. Do not close #35's remaining
visual/accessibility qualifications merely because its checkpoint was merged.

## Historical landing/shell review — 2026-10-17 UTC

The maintainer explicitly selected **#35** and prioritized local visual progress
before hosted CI/deployment work. [Draft PR #77](https://github.com/egohygiene/egohygiene.io/pull/77)
is the new review checkpoint on `feat/landing-shell-35`. Implementation:
`dae9ba8b0318b1975ca8969072821ebdf93d7e9d`. It is stacked on the still-open
ownership draft #76 (`docs/storefront-ownership-75`, head
`98cc8d8eee1e3446a0fe10bbffb1b7aaf6f7526c`); companion store #34 also remains
unmerged. This checkpoint does not merge either ownership proposal.

Read the [rendered review](../design/landing-shell-35.md) first. It contains
before/after desktop and phone views, tablet/high-contrast examples, expanded
copy and RTL stress views, with public-asset provenance links. The root explains
Ego Hygiene, leads into the community store, features the existing heartburst
design preview and presents `.play()` as a featured creative identity. Shared
navigation/footer, mobile disclosure, skip focus and new message-based copy are
implemented. No product, checkout route, provider, deployment or new artwork
was added. The small nested-translation lookup prerequisite is fixed; full-site
localization and supported locale selection remain separate work.

Local verification passes: production build/catalog validation, app/store/domain
typechecks, portable store import guard, 38 distinct focused unit cases across
runs, three accessibility role checks, four production site smoke cases and the
18 existing store/theme browser cases (two mobile locators were updated and
rerun). Scoped formatting and whitespace checks pass. The ledger records exact
scope and limitations. Chromium renders cover 320–1920 widths, short menus,
light/dark/high contrast and synthetic locale stress. Hosted CI and full
cross-browser/device/zoom/screen-reader qualification are not claimed.

**Next:** sync with Alan on the rendered look and feel. #35 remains open for his
visual approval and remaining broad qualification. Review/merge ownership #76
and store #34 only under the current maintainer instructions; after #76 merges,
retarget #77 to main before its eventual merge. Proposed next implementation is
#62 (curated standalone designs and a distinct song-merch discovery path), then
bounded product/mock-provider journey work. Additional designs come after the
store structure is ready. Do not resume #29/hosting automatically from the
older handoff: this selected local visual sequence supersedes that priority.

## Historical ownership checkpoint — 2026-10-17 UTC

Planning [website PR #74](https://github.com/egohygiene/egohygiene.io/pull/74)
merged as `ee59e2f83c59c084c23a5f8bcc3311c2dc830859`; companion
[store PR #33](https://github.com/egohygiene/store/pull/33) merged as
`bfda1a7c6b0ce09258522be8d8fe4bf9cba8b5a3`. GitHub read-back confirmed both.
The maintainer authorized those merges and the first bounded roadmap task;
[issue #75](https://github.com/egohygiene/egohygiene.io/issues/75) now tracks it
in the existing Store v1 milestone. No new roadmap parents or reparenting occurred.

Review receipts: [website draft PR #76](https://github.com/egohygiene/egohygiene.io/pull/76)
and [store draft PR #34](https://github.com/egohygiene/store/pull/34), both open
and unmerged at this checkpoint. Branch: `docs/storefront-ownership-75` in both
repositories. Read the
[comparison/preservation plan](../architecture/storefront-ownership.md) and
[ADR 0007](../architecture/decisions/0007-canonical-storefront-owner.md).
Selected direction, submitted for review: the website owns the V1 storefront
and one composed build; `egohygiene/store` retains its commerce source/research.
Private creative sources stay separate. No application code, dependency, host,
provider configuration or purchase state changed.

The comparison records actual source capabilities, license inconsistencies,
cart/adapter test gaps, path/ID preservation, staged integration and rollback.
Website #59 retains licensing reconciliation; #61/#37/#38 retain any needed
commerce adaptation, journey tests and real-provider qualification. The useful
separate-store cart is not a proven live checkout. See the ledger for evidence.

Verification: source audit and independent review; 174 relative links, eight
cross-repository draft links, ten available anchors, 14 manifest paths, JSON,
fences/newlines and changed-line whitespace checks passed. No application tests
were rerun. Refresh CI at the new PR heads; the following is pre-merge planning
CI evidence. Pre-merge
website CI still stops at 37 formatting diagnostics and unsupported dependency
review (#29 / draft PR #73); store Quality gates pass, E2E fails on ambiguous
`Black / Small` (#32 there). These are not new passing application tests. No
protection/settings changed. Unrelated website PR #73 and store dependency
PRs #26/#27 remain open and untouched.

Next: review the paired ownership PRs, then finish #29's existing CI slice and
specify the single-app Netlify development workflow. Remaining milestone/parent
creation, production hosting and live product setup still need their respective
next checkpoints. Do not start by creating a second storefront or migrating
private repositories. Refresh live GitHub state before resuming.

The dated sections below preserve earlier authority/status; this active section
supersedes their old next actions. They do not describe current PR states.

## Historical discussion checkpoint — 2026-10-16

Website main was refreshed at `db634b887ede348ce85d9c03af789467ab535dcf`.
Separate store main is `599c90ca6a454c0f2e9aa95eab5f8395016474c5`.
Read the [launch plan](../architecture/store-launch-plan.md),
[ADR 0006](../architecture/decisions/0006-store-launch-direction.md), and
[proposed milestone backlog](../roadmaps/store-launch.md) before resuming.

The maintainer requested this documentation checkpoint in both repositories,
then a sync with proposed milestone/roadmap parent issues and sub-issues.
**Do not create those issues/milestones before the proposal is approved.**
No deployment, purchase, repository transfer, or implementation migration is
authorized by this checkpoint. Branch: `docs/store-launch-direction-20261016`.

Review receipts: [website draft PR #74](https://github.com/egohygiene/egohygiene.io/pull/74)
and [store draft PR #33](https://github.com/egohygiene/store/pull/33).
Both are published for review and unmerged at this checkpoint. Documentation
checks passed (142 relative links, available anchors, context JSON and diff
scope); application/provider/deployment qualification was not rerun.

Agreed direction: Ego Hygiene root mission/future product, community `/store`,
featured `.play()` artist, separate music merchandise catalog, local development
and merge-triggered Netlify development preview through a reusable Actions
workflow. Production host and the core product's future path remain open.

Both website and separate store contain store implementations with conflicting
ownership records. Reconcile them first. Keep private merch sources separate as
a recommendation; no relocation has been approved. Existing website CI draft
[PR #73](https://github.com/egohygiene/egohygiene.io/pull/73) remains open on
`fix/ci-baseline`; this checkpoint does not replace or merge it.

Next action: review the linked documentation and proposed milestones with the
maintainer. After approval, reuse/link existing issues, create only missing
sub-issues and parent roadmap records, then sync again before execution.
The dated handoff below retains earlier implementation/test evidence.

## Historical implementation handoff — 2026-10-13

Snapshot: **2026-10-13**. Refresh GitHub and local changes before resuming. This
file is the current handoff; [provenance](provenance.md) retains dated evidence.

## Where work stands

| Item | Observed state / source |
| --- | --- |
| Canonical repository | `egohygiene/egohygiene.io`; website/store in `apps/egohygiene.io` |
| Main at this snapshot | [PR #72](https://github.com/egohygiene/egohygiene.io/pull/72) merged at `0b536b9f62c5921d70c515fdd102001dd39e7f37` on 2026-10-13; this documentation-only merge receipt follows |
| Remaining issue | [#69 — architecture and extension contracts](https://github.com/egohygiene/egohygiene.io/issues/69), open for acceptance review and browser verification |
| Active branch / review | `main`; PR #72 is merged. No next implementation issue has been selected |
| Implementation tested | `08a092b1b576abf9c4b7ea182ec423a586ed5b34`; context commit `e7cf8581e8ec7d80e221c42e18f034465d245ff3` changes documentation only |

#69's first checkpoint extracts an app-owned portable store domain, normalizes
Fourthwall fixture input behind an adapter, and exercises an alternate disabled
fixture through the same contract. It adds a DOM-free compilation/import guard
and architecture/extension/migration guidance. See the
[implementation receipt](../architecture/store-domain-checkpoint.md).

The architecture checkpoint and agent/context layer are now on `main`. The
maintainer authorized the merge on 2026-10-13. The acceptance checklist remains
open for review and browser proof; merging this checkpoint does not close #69.

## Product context to retain

- Prioritize a useful local store; hosting/deployment is deferred. A future host
  choice does not itself require a new frontend framework.
- Designs go onto garments and other products. Showing artwork is not selling
  its source file. One design can support multiple products.
- Song links are optional. Standalone designs and character/world concepts have
  a place without inventing a song association.
- Heartburst is the first real artwork preview at `/store/designs/heartburst`.
  It has empty associations and no product attached. Its display image is an
  opaque web proof; private masters and production approval remain separate.
- Current catalog: 9 records, including 8 fictional records; 3 fictional
  products (2 preview, 1 unavailable). The checkout route list is empty and all
  provider placeholders are disabled. Additional private artwork is not
  automatically ingested by work on this repository.

## Verification and unresolved checks

At the implementation commit above: 38 catalog/build-boundary tests and 23
focused store/Fourthwall unit tests passed, as did typechecks, existing workspace
checks plus the new boundary check, and normal/isolated-preview builds. The
receipt records exact bundle measurements and negative boundary probes. No
dependency or lockfile version changed.

Desktop/mobile browser smoke **did not run**: Playwright's browser download
failed; separately downloaded Chrome 155 then failed at startup because the
execution environment denied required local socket creation. This is an
execution limitation, not evidence of a passing visual review.

Pre-merge GitHub [validation](https://github.com/egohygiene/egohygiene.io/actions/runs/38420486285)
stopped at repository formatting with 37 diagnostics; subsequent CI test steps
did not run. [Dependency review](https://github.com/egohygiene/egohygiene.io/actions/runs/38420486278)
reported that the repository does not support it and requested Dependency graph.
Both logs were rechecked at PR head `e7cf8581e8ec7d80e221c42e18f034465d245ff3`
before the merge. No gate/settings were disabled or bypassed. Post-merge CI and
browser verification are not claimed by this documentation-only receipt; refresh
current checks before resuming. Earlier implementation evidence remains in the
provenance ledger.

## Next concrete actions

1. Refresh `main`, #69 and current CI. Preserve new user/contributor changes.
   The maintainer asked to return and choose the next issue after this merge;
   do not assume a new implementation sprint is already authorized.
2. Choose a bounded next issue. [#29](https://github.com/egohygiene/egohygiene.io/issues/29)
   owns the current CI/format baseline repair; its CI slice can proceed without
   choosing hosting or deploying. Other options are #34's attribution and
   migration contract, #54's cover-order fix, #64's interface localization and
   #70's responsive qualification. #65 owns catalog translations separately.
3. Run the existing preview smoke where Chromium can launch, recording the
   actual revision and results. Reconcile CI blockers in the agreed scope; do
   not repeatedly reinstall browsers after an environment permission denial.
4. Review #69's acceptance checklist against the delivered code and docs. Update
   it with evidence; do not equate a merged checkpoint with a completed issue.
   #36 still owns product presentation and #61/#38 provider decisions and
   real-product qualification. Refresh any selected issue before implementing.

No new artwork generation, Drive import, framework switch or live checkout is
required to finish this architecture checkpoint. Source asset intake resumes
from the authorized private source and the [design guide](../store/next-design-session.md).

## Local commands

Current pins: Node `24.21.0` (`>=24.21.0 <25`), pnpm `11.28.5`, Task v3. Confirm
`.tool-versions` and `package.json` if this snapshot is old.

```sh
mise install node@24.21.0
mise exec node@24.21.0 -- task preview:store
```

The preview opens `http://127.0.0.1:4173/store`; heartburst is under
`/store/designs/heartburst` and the local tryout under `/store/preview/fourthwall`.
For checks, activate the pinned runtime/package manager first:

```sh
pnpm typecheck
pnpm catalog:test
pnpm test:unit apps/egohygiene.io/src/features/store apps/egohygiene.io/src/features/fourthwall-preview
pnpm check
pnpm build
task build:store
pnpm test:store:preview
```

Normal `pnpm build` emits `dist`; `task build:store` emits `dist-preview`. See
[local setup](../store/local-preview.md) for prerequisites. These are repeatable
commands, not a claim they were all rerun for a documentation-only handoff.
