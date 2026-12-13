# Hosted organization roadmap v2 delivery

Tracking [website #27](https://github.com/egohygiene/egohygiene.io/issues/27),
[organization #29](https://github.com/egohygiene/.github/issues/29) and
[repository canary #30](https://github.com/egohygiene/egohygiene.io/issues/30).
This extends the existing retained-model selector and isolated static exporter;
ADR 0017's owner and review-only publication boundary remain intact.

## Versioned source and receipt

The closed `model-selection.v2.schema.json` keeps `modules` restricted to
Core/Audits/Sanity and adds a separate required, nullable `organization_roadmap`.
That slot uses the existing exact public producer/run/attempt/artifact selector.
Its ordinary ZIP contains exactly one regular `organization-roadmap.json` file;
`manifest_sha256` binds that saved model's raw bytes. Provider admission still
requires a successful public canonical-main push/manual run, exact producer head,
artifact identity/digest/expiry and original model clock within the selected age.
Protected/unclassified producer selections disappear before selector validation
or provider access. No name query, latest fallback or retimed model is introduced.

The staged export is the existing request v2: the old three `module_as_of` values
stay separate, while the roadmap clock is its existing top-level binding `as_of`.
The exporter verifies its pinned 20-resource Observatory owner capsule and native
saved-model admission. The hosted private sidecar can describe a denied roadmap
without blocking admitted modules; the direct v2 CLI keeps its existing explicit
selected-input denial. Rejected model bytes, input hashes and source diagnostics
do not enter public provenance.

The closed companion receipt v2 preserves the three existing module descriptors
and adds `organization_roadmap: {selection, model}`. `selection` uses the original
six-field transport/presentation descriptor; `model` equals the export manifest's
native roadmap binding exactly. Transport provenance is independently retained
from native Observatory owner `5d8e8a2f47daa29e63c154f78931254f3b07692b`.
An admitted selection binds the raw input digest, presentation digest and original
clock to its native model. Native denial becomes `OWNER_INPUT_DENIED` with null
source identity/clock/digest. Stale and inaccessible inputs retain their closed
states. Captured-input replay still cannot mint a provider-selection receipt.

## Existing manual workflow

Dispatch `intelligence-model-artifacts-export.yml` on canonical main with the
checked-in `selection_path`, its exact `selection_sha256` and ordinary
`retention_days`. A v2 request retains
`organization-intelligence-static-v2-<run>-<attempt>` and
`organization-intelligence-model-selection-v2-<run>-<attempt>`. Their contents
remain the sealed manifest/site tree and separate single public receipt.
The same workflow selects v1 requests with the unchanged v1 artifact names and
closed schema/output. It adds no schedule, publisher, deployment or credentials.

A real hosted roadmap selection requires a genuine retained native-model artifact.
The local historical owner sample is qualification input, not a fabricated
producer run. The matching Relay/static-intake and organization verifier changes
must be integrated before root performs actual export/intake/publication.
Existing complete-predecessor recovery remains required at the consumer.

## Bounded qualification

Functional source `249c66635c1a48e08261d8c25bea6368fe24dadc` passes 19 focused
Python tests, including old v1 bytes, explicit v2 absence, one-file ZIP closure,
original saved-model bytes/clocks, protected selection and native-denied/stale
receipt redaction. The three native roadmap tests pass against the genuine local
saved model, including changed hash/clock/public scope/symlink/capsule controls.

Actual populated v2, absent v2 and legacy v1 exports all pass with private bound
presentation sidecars. Their closed manifests validate; the populated result is
partial, carries original roadmap clock `2026-12-10T05:37:36Z`, and has manifest
SHA-256 `bee517ab92b27bab04f055a2947a743b5cdb8ea5d4b044758f13fb1de192ebe6`.
All three original Core/Audit/Sanity descriptors equal the legacy export, with
clocks `2026-12-09T11:16:04Z` and `2026-12-08T14:05:24Z` respectively.
The five strategy reviews remain null, proposal/blocked/optional states and
missing/stale repository bindings remain source-owned.

An actual clock mismatch produces an isolated incompatible roadmap with the
hosted sidecar and exits unsuccessfully with no output in direct CLI mode. Broad CI, browser, deployment, real retained roadmap acquisition,
consumer recovery and live canary acceptance are not claimed by these local
checks. Eight existing aggregate size findings and unsupported dependency review
remain separate. No generated normalized snapshot is committed.


## Crossed-clock companion control

The subsequent repository-canary source includes v2-only hardening at
`b77108cb3a2f461cb802ed30ca0e2cf9cd2ebea2`: finalization requires the manifest's
closed three `module_as_of` values to equal the request exactly. Twenty focused
selector tests pass, including a crossed-manifest clock mutation that fails
before the repair. An owner-denied input keeps its original manifest/request
clock and redacts receipt source metadata to null. Existing v1 behavior and the
schema owner remain unchanged.
