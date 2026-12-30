# ADR 0026 — Visitor privacy and environmental evidence

Proposed under #13 on 30 December 2026. Keep visitor analytics off.
[Privacy choices](../../../apps/egohygiene.io/src/pages/PrivacyPage.tsx)
and [the cold-route sample](../../development/storefront-transfer-185.md)
describe this build. The site can answer the first two questions offline.

| Decision | Smallest useful evidence |
| --- | --- |
| Did a change add shop download cost? | Compare cold requests at fixed widths and compressed build sizes under #185. |
| Can a visitor reach the right help page or return to a product? | Run synthetic browser journeys and a human walkthrough without recording visitors. |
| Do real visitors encounter missing pages? | Unknown. If synthetic checks miss recurring failures, consider daily aggregate status counts on allowlisted route patterns after host review. |
| Which product converts best? | Outside this scope. No order joins, identifiers, referrals or tracking pixels. |

## Data boundary

The application sends no analytics requests and sets no analytics cookie,
identifier or analytics storage. There is no analytics processor, retention
period, individual profile or analytics deletion queue. A refusal, GPC,
Do Not Track, missing signal and script failure all receive the same off
state. There is no need to read a signal or opt out to get this behavior.
Clearing preferences and Flow Lab recovery are distinct actions described
on the page. Third-party handoffs have separate policies. Hosts receive
request IPs. Confirm server logs, IP handling, backups, retention, access,
deletion contact and subprocessors with the operator before deployment.
Do not repurpose security logs for analytics.

Log-derived aggregation still processes requests. A self-hosted collector
adds operations, incident and deletion work. [GoatCounter](https://www.goatcounter.com/)
and hosted estimates would introduce another dependency and require review
of destination, terms, transfer, collection defaults, retention and cost.
None is necessary to answer the current questions. Revisit only for a
specific decision. Propose route allowlisting, suppression of small groups,
no raw request storage, short expiry with verified deletion, refusal on
DNT or GPC, withdrawal and fail-closed behavior. Resolve [consent](0025-consent.md),
CSP, budgets, failure drills and updated disclosures before any request.

## Sustainability evidence

The public page gives the date, source revision, units, method and limits
for a fixed four-route local sample. Keep the sample pinned. New numbers
need a newly dated, reproducible report. Record environmental status as
**unavailable** until a reviewed Observatory contract supplies source,
observation time, scope, method, unit, uncertainty and validity. Missing,
stale or failed estimates stay unknown. File sizes cannot establish energy,
emissions, renewable sourcing, offsets, traffic or a per-visitor footprint.
No provider widget or environmental badge is warranted.

Link privacy choices and the method from future Trust Center material, and
use the same reviewed evidence in Repository Intelligence when available.
The current link leads to repository evidence only. Before closing #13,
check deployed network and storage on each host with preferences on and
off, unavailable providers and scripts disabled. Have a human compare
the privacy copy, logs and deletion procedure with actual operation.
