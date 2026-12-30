# ADR 0025 — Consent and optional scripts

**Defer c15t adoption.** Local design decision for
[#19](https://github.com/egohygiene/egohygiene.io/issues/19), 30 December
2026, from website revision `b9c3fde`. The proposed React contract is a
[private experiment](../../../experiments/consent/Consent.tsx). It has no
consumer on the public site. No SDK, analytics, consent service or tracking
tag was installed. Nothing was published or sent to a consent provider.

## Why defer

A site-specific vendor and storage inventory must establish what needs
consent. We have no reviewed inventory, jurisdiction matrix or decision
about evidence custody. Shipping a universal banner now would present an
unverified policy. A browser choice can demonstrate a script gate locally.
It cannot establish legal compliance or prove a historical choice to an
auditor. Keep all optional scripts out of the production build.

### Alternatives reviewed

Checked upstream documentation and registry metadata on 30 December 2026.
These observations describe the vendor's software. The local tests below
exercise only our own implementation.

- **Use c15t locally.** The [React guide](https://c15t.com/docs/frameworks/react/quickstart)
  recommends `c15t/react` for React 18/19, with a provider, banner, dialog,
  reopen control, [headless hooks](https://c15t.com/docs/frameworks/react/headless)
  and [translation overrides](https://c15t.com/docs/frameworks/react/translations).
  The [registry](https://registry.npmjs.org/@c15t%2Freact/3.4.0) reports
  Apache-2.0 and 4,205,697 unpacked bytes for `@c15t/react` 3.4.0. That
  includes distribution files and excludes dependencies. Measure a
  production Vite import, CSS, language chunks, parse time and startup
  on a low-end device before adding it to the site. Inth maintains the
  community edition. Pin the chosen release and recheck notices and
  dependencies at every upgrade.
- **Use a backend.** The [mode guide](https://c15t.com/docs/concepts/modes)
  describes `local()` (formerly offline), `hosted()` and `manifest()`.
  Local resolves bundled rules, normally saves to a cookie and localStorage
  and has no central history. Hosted calls `GET /init` on page load.
  A manifest can avoid that call until a location lookup is required.
  Both backend modes post choices to `/subjects`. Backend records require
  independent review of revision history, access, export and retention.
  [Self-hosting](https://c15t.com/docs/self-host/quickstart) requires an
  operated service, database, migrations, backup, recovery and deletion.
  The [current managed option](https://inth.com/docs/sdk/react/quickstart)
  for new customers uses the Inth SDK. Neither path is selected.
- **Keep a small private contract.** This lets us test independent opt-ins
  without a processor, site change or permanent SDK commitment. A real
  adapter still needs security, legal, accessibility and operations review.

### Compatibility constraints

[Version 3](https://c15t.com/docs/frameworks/react/upgrade-v3) moves policy
packs to rules and can read older stored choices. Never infer an Ego Hygiene
grant from an older vendor record. [Regional rules](https://c15t.com/docs/concepts/policies)
can include opt-out behavior and local mode cannot derive IP location.
Require reviewed profiles, including a restrictive unknown-region fallback.
Do not infer jurisdiction from language.

[Scripts](https://c15t.com/docs/frameworks/react/scripts) can be gated and
withdrawal can require a reload. Some integrations load immediately.
[Google Consent Mode](https://c15t.com/docs/integrations/google-tag)
signals alone cannot establish zero traffic before permission. Require a
network trace, no early tags or preloads and vendor-specific cleanup.
[React rendering](https://c15t.com/docs/frameworks/react/rendering)
can defer the banner until hydration. Keep optional tags out of server HTML
and out of the first browser render. Under a [strict CSP](https://c15t.com/docs/frameworks/react/content-security-policy),
prefer external styles, hash or nonce any approved inline bootstrap or
theme, and enumerate backend and vendor origins. Do not relax the site
policy for a default widget. Check focus return, native keyboard interaction,
assistive technology announcements, motion, contrast and zoom in every
approved theme and locale before adoption.

### Managed processing review

[Inth's privacy policy](https://inth.com/legals/privacy-policy) describes
consent records that can include masked IP, user agent and metadata.
Regional stores can be shared with tenant isolation. It lists potential
subprocessors including Vercel, PlanetScale and ClickHouse. Verify the DPA,
actual regions, transfer mechanisms, tenant controls and active subprocessor
list for the chosen account. Define retention separately for evidence,
telemetry and backups. Rehearse subject lookup, export, deletion, purge
windows and account termination. Deleting the browser record does not erase
the service copy.

Verify dashboard roles, authentication and key rotation separately from
public origin validation. Never ship administrative credentials. Demand
outage, restore and availability evidence. A timeout must block optional
activation and still allow local withdrawal. [Advertised pricing](https://inth.com/pricing)
included one project and 500 sessions per month at no charge when reviewed.
Verify eligibility, billing units, overages and service guarantees before
any commitment. No account, SLA, residency or spending was authorized here.

## Candidate interface and limits

- [Policy](../../../experiments/consent/policy.ts) owns explicit policy and
  configuration versions, a synthetic region profile and three independent
  purposes. Necessary tab storage holds a choice only after a decision.
  Unknown regions cannot opt into advertising. Missing or unreadable data,
  incompatible versions and malformed choices never authorize a script.
  Change the configuration version when the vendor registry changes.
- `Consent` takes the policy, typed vendor declarations, a complete copy
  dictionary, an optional `onChange` observer and optional synchronous
  `Evidence.verify` and `Evidence.record` checks. A negative response or
  exception disables all optional scripts. This seam only simulates a
  receipt. A remote adapter would need authenticated, idempotent writes,
  timeouts, cancellation and a fresh authorization check before activation.
- The inline preferences, necessary-only action and policy disclosure remain
  available together. Theme slots follow the workspace Identity CSS tokens.
  English and Spanish are examples. The static shell loads no optional code.
  Only saved grants start dynamic imports. Modules have no startup effects
  at import time. Each returns a disposer, and withdrawing while loading
  prevents late activation. Loaded bytes and previous requests cannot be
  recalled. The local host can see which mock assets were requested.
- `sessionStorage` is mutable and tab-scoped. Browser session restoration
  can preserve it. Storage failures can keep an older record from being
  erased. Do not treat it as durable revocation, cross-device state or
  independent proof. Require a reviewed invalidation strategy for real sites.

## Reproduction and exit

From the repository root with the pinned workspace and Playwright browsers:

```sh
pnpm exec tsc --project experiments/consent/tsconfig.json
node --test tests/tooling/consent.test.mjs
pnpm exec playwright test --config experiments/consent/playwright.config.ts
node experiments/consent/serve.mjs
```

The last command serves a separate temporary build on loopback port 4337.
Try `/?lang=es`, `/?revision`, `/?config`, `/?unknown` or `/?unavailable`.
The browser suite covers keyboard and focus, requests before and after
decisions, withdrawal and reload, version changes, denied storage, service
failure, static fallback and narrow reflow with enlarged text. Manual
screen-reader, browser zoom and device review remain open.

Before publication, [#18](https://github.com/egohygiene/egohygiene.io/issues/18)
must qualify the release and a clean consumer must install the real tarball.
[Hygiene](https://github.com/egohygiene/hygiene/issues/17) owns policy,
[Holon](https://github.com/egohygiene/holon/issues/11) the blueprint and
[Relay](https://github.com/egohygiene/relay/issues/21) deployment validation.
Each site owns actual vendors, disclosures, legal review and configuration.
Reconsider c15t when these inputs and cost evidence exist. To replace it,
disable script loaders, remove provider and CSP allowances, revoke service
access, reconcile retained evidence, clear only owned keys, bump versions
and require a fresh choice. To retire today's experiment remove the fixture
and its tooling test. There is no site migration.
