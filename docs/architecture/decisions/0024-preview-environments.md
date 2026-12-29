# ADR 0024 — Preview environments and infrastructure ownership

**Decision for [#21](https://github.com/egohygiene/egohygiene.io/issues/21) · 29 December 2026.**
Keep the existing static-site release profile. Use the host's native version
and routing controls for the first preview. **Defer Pulumi.** Recommend the
Cloudflare Workers Static Assets trial to [#89 A](https://github.com/egohygiene/egohygiene.io/issues/89)
if the owner verifies the account, domain, terms, quota and rollback path.
Keep the local build and manual review available at zero hosting cost.
This decision sets the environment model. The owner still selects the host.

## What needs a host

| Surface | Classification and owner |
| --- | --- |
| Landing site, directory, integrated Intelligence, catalog and Flow Lab mock | One static artifact maintained by the website team. The browser stores optional preferences and a tab-local Flow Lab snapshot. No managed database. |
| Host adapter | One externally hosted artifact plus stateless routing. The host must serve files, preserve queries on canonical redirects and return genuine 404 responses. Review the Worker together with the exact asset digest. |
| Domain, TLS, redirects, quotas and logs | Provider resources controlled by the domain owner under #89. Inventory existing bindings before changing anything. |
| Checkout, order support and eventual real music generation | Separate service owners. Purchasing stays disabled and generation stays local and simulated. Any service integration needs its own security, rights and data review. |
| Private playground, provider trials and feed fixtures | Local only. No public host or cloud resource. The organization Intelligence publisher has its own lifecycle. |

## Four review stages, one release candidate

| Stage | Purpose and address | Access, configuration and lifetime |
| --- | --- | --- |
| Local | Engineer builds and inspects loopback HTTP using the [local rehearsal](../../development/host-rehearsal.md). | No cloud account. Use synthetic data, normal build and disposable routing state. Delete staging files after the check. |
| Dev | Engineer and reviewer inspect a PR by SHA. Run the artifact locally by default. | Read-only CI, no deployment secrets, no automatic hosted URL. If later approved, protect an isolated temporary address, avoid production bindings and remove it on PR closure. |
| Staging | Owner rehearses the exact release digest, redirects and recovery off the public domain. | On demand. Reuse loopback until a protected, access-tested hostname is available. A trusted operator alone can deploy with staging-only scope. Tear down on decision, retain the receipt. |
| Production preview | Owner-authorized public under-construction site at `https://egohygiene.io` if approved. Redirect www to the apex, preserving path and query. | Protected manual release by the owner. Host credentials stay with the operator. Use #97's visible stage, keep all purchase controls disabled and retain current and previous known-good releases. |

The website package owns the version. Build a candidate twice under
[#17's release convention](../../ecosystem/REPOSITORY_RELEASE.md), compare
paths and hashes, archive the immutable bytes and reviewed host plan, and
record commit, lock digest, version, environment and approver. Promote the
same candidate for the same stage configuration. Rebuild and repeat review
if the banner, content, origin, indexing or any other build input changes.
Keep the production canonical origin on the approved public build. Restrict
nonproduction exposure with real access controls and a host noindex header.
Require separate browser storage origins and no production aliases on trials.
Private evidence never belongs in a deployable file. Exclude raw access logs,
tokens and account identifiers from public receipts.

## Options and cost

Checked the following public documentation on 29 December 2026. Confirm the
applicable plan and terms again at #89 A before making a commitment.

- **Worker with Static Assets.** [Free limits](https://developers.cloudflare.com/workers/platform/limits/)
  and [asset rules](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/)
  allow 20,000 files per version, 25 MiB per file and 100,000 Worker requests
  per account per day, with a 10 ms CPU allowance per invocation. Our
  `run_worker_first` configuration invokes code even for files. At ten
  invocations per cold visit, 10,000 such visits would consume an otherwise
  unused daily account quota. Bots, other Workers and repeat fetches reduce
  that allowance. A quota error can return 429. Monitor total invocations,
  CPU, failed requests and asset errors. At 80% of quota, review traffic
  and pause optional previews. Do not auto-upgrade. Decline this option if
  capacity, terms or protection would require unapproved spending.
- **Manual static fallback.** Serve the archived site locally or evaluate
  the owner's existing static host using the same HTTP inspector and
  explicit routing configuration. Local review has no hosted service fee.
  No external host has been proven free, available or compatible for this
  account. A plain SPA fallback loses genuine 404s and mixed slash behavior.
  [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)
  restrict business and e-commerce hosting. Avoid it for the combined website
  and merch store. Leave the separate Intelligence publisher alone.
- **Pulumi.** The [Cloudflare provider](https://www.pulumi.com/registry/packages/cloudflare/)
  can manage DNS and other account resources. It would add a CLI, language
  runtime, SDK, provider plugins, per-environment configuration and state
  for a single stateless release. The [open-source CLI](https://github.com/pulumi/pulumi/blob/master/LICENSE)
  is Apache-2.0. [Pulumi Cloud](https://www.pulumi.com/pricing/) is a
  separate service. Verify organization, OIDC and drift entitlements before
  relying on them. A DIY backend avoids a managed subscription and transfers
  storage, security and recovery duties to the operator.

| Operational question | Native release chosen for the preview | Pulumi if multiple managed resources become necessary |
| --- | --- | --- |
| Review, policy and tests | Diff the generated route plan and hashes. Validate public projection, cost, exposure, HTML and HTTP locally. Live quota, TLS and bindings need owner inspection. | Typed config, stack tests and policy can constrain regions, tags, deletion, retention and cost. [Preview](https://www.pulumi.com/docs/iac/cli/commands/pulumi_preview/) runs program code and may need provider access. It cannot promise an offline cloud diff. |
| State and secrets | Provider owns versions. Owner retains restricted, encrypted configuration snapshots and artifact backups, limits writers to one protected deployment at a time and rehearses restore. No cloud secrets in build or PR jobs. | Assign a state custodian per stack. Require access control, locking, versioned encrypted backups and a tested restore. A [DIY backend](https://www.pulumi.com/docs/iac/operations/stack-management/using-a-diy-backend/) needs independent [key recovery](https://www.pulumi.com/docs/iac/concepts/secrets/). Avoid a sole local copy. |
| Import and drift | Read and compare current domain, TLS, routes, version, exposure and quota to the saved plan before and after a release and on incident. Log drift for manual resolution. | Map external IDs to owners. [Import](https://www.pulumi.com/docs/iac/guides/migration/import/) changes state. Approve each adoption and require a subsequent no-change preview. Use [refresh preview](https://www.pulumi.com/docs/iac/cli/commands/pulumi_refresh/) to inspect drift. No automatic repair. |
| Delivery and removal | Owner applies reviewed configuration manually. Move hosts by retesting the same archive against the next adapter. Revoke trial access and remove only verified temporary resources. | Separate trusted preview, apply and destroy authorities. Prefer short-lived OIDC where supported. Backend access and cloud-provider access are separate. Redact outputs. Transfer custody and export state before relinquishing management. Preserve existing resources. |

**Implementation-only #21 criteria are inapplicable.** No Pulumi resources
were selected. There is no stack, pin set, backend, bootstrap task, cloud
preview, import, OIDC workflow, apply, drift job, teardown or state-recovery
test to deliver. The local Worker check validates HTTP behavior only. Reopen
the decision before adopting existing DNS into code, adding durable storage
or operating repeated managed services. Isolate any future stack, pin all
tools and require sandbox, recovery and deletion protection tests first.

## What #89 must prove

1. Verify domain and account access privately. Record current DNS, TTLs,
   DNSSEC, certificates, mail records and existing site recovery. Check
   [custom-domain prerequisites](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/)
   including an active owned zone and conflicting CNAMEs. Confirm exact
   apex and www handling separately, access policy, log minimization,
   retention, free-plan headroom and a responsible on-call owner.
2. [Holon #39](https://github.com/egohygiene/holon/issues/39) supplies a
   [proposed static profile](https://github.com/egohygiene/holon/blob/77ec2f42468722e38061f1067dc00656399e1223/docs/deployment-profiles.md).
   [Relay #33](https://github.com/egohygiene/relay/issues/33) and
   [#38](https://github.com/egohygiene/relay/issues/38) concern Intelligence
   and Pages. They supply no Workers apply authority. #20 can proceed
   separately. #96 owns artifact commands, #97 preview behavior, and #89 B/C
   explicit release approval and external proof. Reserve commerce for #38/#39.
3. Check HTTPS, aliases, canonical and noindex metadata, assets, direct loads,
   real missing pages, 429/5xx behavior and disabled checkout from outside.
   On failure stop promotion. The owner can restore a known-good
   [version with matching code and assets](https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/).
   Only the latest 100 versions are rollback candidates. Keep independent
   archives. Check both old and new hashed assets during propagation. For
   a first release restore the prior site or use a reviewed maintenance
   version. Reverse DNS separately from the private snapshot if necessary.
   Retest, record results and revoke temporary credentials. Provider orders
   and data require separate recovery.

This extends [ADR 0022](0022-static-host-rehearsal.md) and preserves
[ADR 0023](0023-static-release-candidate.md). No cloud resource, billing
change, live release or DNS change resulted from this decision.
