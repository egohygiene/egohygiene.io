# ADR 0020 — Retain the static storefront and hosted provider handoff

Proposed December 12, 2026 for #61 and #69.

The [comparison and runnable proof](../../store/commerce-foundation-61.md)
favor the current renderer, portable domain and validated catalog over a
Shopify-first migration. Maintain the [extension contracts](../store-extension-contracts.md).
The site may compare reviewed variants. The provider confirms the final selection.
Only the purchase action can supply a URL. Adding a provider requires a reviewed
adapter and independent qualification. Keep the disabled adapter as a consumer test.

This preserves deep links, static rendering, accessibility and source-language
fallback. It costs an extra selection at checkout. Revisit when a qualified provider
can carry a verified selection or a single cart becomes a requirement. Roll back
the application and fixture changes together to 935ee11 without catalog migration.
Do not delete private draft databases when rolling back the inactive server adapter.
