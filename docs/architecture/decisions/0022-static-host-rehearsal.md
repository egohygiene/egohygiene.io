# ADR 0022 — Rehearse the existing site on a free static host

Proposed 2026-12-26 · #21, #89 A and #96 A · [operator notes](../../development/host-rehearsal.md)

## Boundary

One static publication at `https://egohygiene.io` owns the store and the rest of the
site (ADRs 0007, 0012 and 0020). Build on the operator's machine. Use Cloudflare
Workers Static Assets as the first **local rehearsal**. No DNS, environment,
provider, checkout, real account or release decision follows from this trial.
The earlier Netlify development preference remains an option. Keep Caddy as
the local reference. No private studio service, database, credentials, stock,
payments, asset masters or new cart in this boundary.

Use one small edge adapter for the contract that a plain file server misses:
slashless store paths alongside slash-terminated Intelligence paths, canonical
redirects without losing queries, real 404s and methods. Generate paths from
the verified normal build and existing alias definitions. Fail closed if a
route collides or changes. Do not copy a second route registry into source.
The browser and store domain never import the Worker or its configuration.

## Infrastructure

**Defer Pulumi.** No resources are managed by this rehearsal. A static artifact
plus a host configuration is sufficient to test the transport; the stack,
provider plugins, state, import, secret encryption, drift detection, OIDC and
apply/destroy criteria of #21 do not apply to this proposal. This is not a
successful IaC trial. [Pulumi state](https://www.pulumi.com/docs/iac/concepts/state-and-backends/)
would need an owner, backups, recovery and access controls even with a DIY backend.
Revisit a versioned, isolated stack before importing existing DNS or maintaining
multiple services, persistent authoring storage or repeated controlled resources.
Do not adopt a hosted control plane just for this experiment.

## Acceptance and reversal

A fresh, normal website build must pass the existing raw document and non-size
artifact checks, include no commerce routes, and fit host file limits. Reuse the
existing loopback HTTP inspector with a real local Worker. Record source, config,
artifact digests and results separately. Existing cost limits continue to fail
the overall check when exceeded. Do not provide an apply command. Keep #97
construction mode, a real custom domain, staging access, budget disposition,
deployed smoke and actual rollback open. Remove the optional adapter and command
to reverse this experiment; no data migration or infrastructure teardown.
