# Commerce review for one offer

[Website #9](https://github.com/egohygiene/egohygiene.io/issues/9) carries forward
[Store #12](../migration/store-retirement/issues.md#store-12--define-commerce-legal-policy-applicability-for-billing-aml-kyc-and-regulated-flows).
The current store has previews and no qualified live checkout. No seller, provider,
territory, identity process or private contact is approved by this document.

## Where to get help and what can be retained

| Need | Current route and responsible party | Data and retention boundary |
| --- | --- | --- |
| Website or accessibility issue | `/help` and `/accessibility` lead to public GitHub reporting. A private accessible alternative awaits #115. | Give the page and steps. Remove identifiers from links and images. Reports may persist publicly under GitHub's controls. |
| Payment, delivery, return or cancellation | `/store/help` explains how to find the seller and private order contact on a qualified offer or confirmation. #38 must verify each destination. | Keep order numbers, receipts and addresses in that authorized private channel. Confirm the seller's retention schedule before launch. |
| Preferences and browsing | `/privacy` and `/terms` are provisional. Browser settings can clear saved language and theme. | Host logs, access, retention and any required privacy choices still need #89 evidence. |
| Verification or financial review | No intake on this public site. Confirm the responsible party and qualified review before any collection. | No identity documents, payment credentials, screening results, verification state or private evidence in the catalog, GitHub, generated metadata or public logs. |

## Version 1 review matrix

Use [the tooling evaluator](../../scripts/commerce-applicability.mts) for each activity,
offer revision, provider and territory separately. Review every actual flow for the
selected offer. A separate hypothetical capability cannot hold up an unrelated sale.

| Activity | Questions for the operator and provider |
| --- | --- |
| `none` | With no live offer, provider or controls, commerce disclosures are inapplicable. Website privacy and access reviews continue. |
| `sale` | Who sells, collects payment and tax, handles refunds and provides private support? Check billing terms and payment methods. |
| `subscription` | Also document recurrence, renewal notice, charges and how to cancel. |
| `marketplace` | Add seller terms, onboarding and verification duties, privacy notices and restricted transactions. |
| `payout` | Who pays contributors, handles tax reporting and checks restrictions? Review settlement terms. |
| `facilitator` | Review payment methods, settlement responsibility, restrictions and financial risk with qualified counsel. |
| `regulated` | Obtain jurisdiction-specific review of restrictions, risk disclosures and all controls in scope. |
| `unknown` | Block the decision until the activity is understood. Missing offer or region also blocks commercial review. |

Record actual questions about stored value, money transmission, identity, beneficial
ownership, sanctions, AML or KYC as explicit controls. Payment alone establishes
none of these duties. Check the business model and applicable jurisdiction with a
qualified reviewer. The [FinCEN CDD FAQs](https://www.fincen.gov/resources/statutes-and-regulations/cdd-rule-faqs)
are a starting point for US coverage questions.

### Review and handoff

1. Call `evaluateCommerce({ scope, reviews: [] }, asOf)` with an ISO calendar
   date. Supply version 1, activity, public offer revision and provider slugs,
   two-letter region and the ordered list of controls. Use null for absent facts.
2. For each requested policy, retain the exact scope, rationale, public HTTPS
   source, reviewer role, review date and last valid date. Record provider,
   operator or shared duties separately for each policy. Describe the split in
   the rationale. Informational and inapplicable decisions also need evidence.
   Identity and regulated matters require legal or compliance review. Never
   submit private records to this tool. It checks consistency and dates. Humans
   must verify the source, reviewer authority, actual duties and public wording.
3. A blocked result leaves the affected decision unresolved. A reviewed result
   allows editorial review only. Transfer approved facts to [#38's product
   qualification](product-readiness.md) and [Hygiene #17](https://github.com/egohygiene/hygiene/issues/17).
   Use the shared Holon renderer and Relay checks for publication. Billing, AML
   and KYC still require their own reviewed public references. This tool emits
   no policy text, site profile, publication approval or checkout authorization.

### Data handling and provider changes

Before activation, document the destination, transferred fields, purpose, legal
basis, notice and any required consent for each handoff. Inspect the actual URL,
referrer and redirects. Send only approved public offer information in links.
Verify how the provider receives delivery and payment information at checkout.

Default to retaining no verification records here. If an operator duty is
confirmed, approve a private system, minimum necessary state, named access roles,
audit trail, retention period, legal holds and deletion process before intake.
Restrict access to authorized staff. On exit, withdraw the affected offer, resolve
outstanding refunds and support, securely transfer only authorized records, revoke
access and confirm deletion or required retention. Repeat review for the replacement
provider and invalidate old evidence whenever scope or terms change.

Run `node --test tests/tooling/commerce-applicability.test.mjs` to exercise
[synthetic cases](../../tests/tooling/commerce-applicability.test.mjs).
