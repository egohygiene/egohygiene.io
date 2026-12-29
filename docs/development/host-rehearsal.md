# A first home for the website · #21 / #89 A / #96 A

**Recommendation, 2026-12-26:** try one Cloudflare Worker serving Static Assets
on the free plan. Build on your own machine. Keep the catalog and all pages on
the same host. A buyer later follows one reviewed external checkout link for
one physical product; the supplier takes the order. The site needs no database,
customer accounts, Stripe keys, webhook service or always-on server for that.
The private company workspace stays off the host. See [ADR 0022](../architecture/decisions/0022-static-host-rehearsal.md).

## Reproduce without an account

Use the pinned repository runtime and install the optional runtime **outside**
the application's dependencies, from the repository root:

```sh
task setup:store
npm install --prefix .cache/host-runtime --ignore-scripts --no-save --no-audit --no-fund wrangler@4.177.0
task qualify:host:local
```

The last command is `node scripts/rehearse-host.mjs --target local`. It replaces
the normal app dist, never the isolated preview. It only accepts that target.
Review `test-results/store-qualification/host/local.json` after each run. On
a failure before a receipt is written, discard any old receipt. Check the
source identity, build/config/Worker digests, HTTP result and overall result
separately. Eight known size findings currently mean exit 1 even if HTTP passes.
Do not raise thresholds, ship a preview or treat a partial pass as a release.

The runner builds the normal static artifact, checks raw public content,
catalog state, excluded inputs and file hashes, then stages only those bytes
in a disposable directory. It starts Wrangler on loopback without persistent
state or remote bindings, exercises the existing HTTP inspector and stops.
There is no upload command. The optional runtime API is experimental; retest
the route contract before changing versions. Keep the Caddy check separately.

Why a Worker? [Global HTML handling](https://developers.cloudflare.com/workers/static-assets/routing/advanced/html-handling/)
does not express both `/store` and `/roadmap/`. The adapter uses the site's
existing canonical pages and Intelligence aliases, preserves queries on 308s,
returns actual 404s, and only reads known files. No SPA fallback. Read-only
health at `/healthz` is a liveness signal; also check real pages and assets.

## Cost and constraints

- [Worker-first traffic](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/)
  includes requests for CSS, images and other files. Budget for all requests,
  not visitors. [Workers Free](https://developers.cloudflare.com/workers/platform/pricing/)
  has 100,000 requests/day across the account and 10 ms CPU per invocation.
  Exhaustion can mean 429s. The local run proves neither edge timing nor capacity.
  [Free static limits](https://developers.cloudflare.com/workers/platform/limits/):
  20,000 files/version and 25 MiB/file. Keep originals off the website.
- Keep free service only, no automatic upgrade. Monitor total requests and
  failures; review static-first exceptions for exact immutable files if usage
  warrants it. A domain renewal and supplier fees are separate costs.
- [Netlify Free](https://www.netlify.com/pricing/pro-vs-free/) remains an alternative
  if retaining external DNS matters; check plan eligibility, the 300-credit
  monthly allowance, pause behavior and route parity before selecting it.
  [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)
  and [Vercel Hobby](https://vercel.com/legal/terms) are poor fits for selling.

## Separate decisions before going public

1. **Local / dev:** use the existing dev loop for changes and this on-demand
   check for a clean candidate. No permanent dev host. Resolve or explicitly
   disposition the existing qualification failures in their owning issues.
2. **Private staging:** only after approval, create a separate protected
   hostname and configuration. Verify anonymous access is denied, alternate
   preview hostnames are disabled and there are no production credentials.
   Noindex is not access control. Keep canonical URLs and the sitemap pointed
   at production. Record the exact artifact, config and source for each stage.
   The current local-only config has no public routes. The repository preview
   and deployment workflows are placeholders, not an active release mechanism.
3. **Domain:** confirm ownership, registrar, DNS provider, existing HTTPS,
   DNSSEC and current records first. The checked-in CNAME is historical intent,
   not evidence of live DNS. [Custom Domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/)
   require an active Cloudflare zone and cannot take over an existing CNAME.
   Export the zone including mail/TXT records, identify conflicts and prepare
   a reviewed restoration plan before touching any records or nameservers.
4. **Public preview (#97):** require separate approval and the construction
   notice. Keep purchases off. Promote the same approved bytes where possible;
   record any environment differences and the prior deployment/version. Verify
   TLS, apex and www policy, redirects with queries, direct product loads,
   roadmap, assets, missing pages, robots/sitemap, and disabled buying from
   outside. No provider activation is part of hosting.
5. **Rollback:** on a failed smoke test or unexpected sale link, suspend the
   affected offer at its provider if necessary and restore the last known safe
   [Worker version](https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/)
   including matching assets. On a first release have a reviewed maintenance
   version or restore the prior site. Reverse DNS changes separately from the
   saved snapshot if needed. Repeat external checks and record the result.
   A Worker rollback cannot cancel orders or undo provider changes.

Keep #21's infrastructure choice, #89 environment work, #96 hosted proof and
#97 public preview open. Do not infer control of DNS or readiness from this run.

## 29 December 2026 · Sprint 2

[ADR 0024](../architecture/decisions/0024-preview-environments.md) now resolves
the #21 tool decision above. At `350c7c2` the same local Wrangler 4.177.0
rehearsal inspected 46 pages and 69 files. The largest was 674,543 bytes.
All 788 HTTP requests passed. The command correctly returned failure for
the eight aggregate size findings under #52. The ordered file digest was
`7f3279301c089b0bdaa5eb32a37b3b489209aec92cff7b39b5abc40dda68c3d9`.
The result provides local routing evidence. #89 still owns external validation,
host selection, domain rights, cost acceptance and actual rollback.
