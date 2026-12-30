# Prepare a launch packet

[Issue #5](https://github.com/egohygiene/egohygiene.io/issues/5) covers a dry run for one product and the relevant directories. The [first](https://github.com/egohygiene/egohygiene.io/issues/5#issuecomment-5461747493) and [second](https://github.com/egohygiene/egohygiene.io/issues/5#issuecomment-5469291420) additions bring the total to twelve distinct candidates. Startup Fame appears once.

## Run locally

Use the repository's pinned Node and installed workspace dependencies. From the repository root, reproduce the review or run the tests.

```sh
node scripts/launch-packet.mjs --product egolint --as-of 2026-12-30
node --test tests/tooling/launch-packet.test.mjs
```

The first command writes JSON to stdout. It makes no network requests, changes no site files, and has no submit operation. A successful exit means the report was generated. Read `readiness`, then each channel's `preparation` and `blockers`. Invalid inputs produce an error without printing their contents. Keep the report and input outside published paths.

**Review on 2026-12-30 UTC.** All seven [website products](../../apps/egohygiene.io/src/content/products.ts) were in development or planned. All 84 projections were blocked. Egolint contributed a name, category, description, repository and site profile. Its profile does not establish a direct working product URL. The missing release review, product availability and approved press kit each block every channel. The [fictional test](../../tests/tooling/launch-packet.test.mjs) exercises a complete packet for two profiles. A real mature product remains outstanding.

## Supply reviewed inputs

When a product is available, run again with `--input /path/to/reviewed-public-launch.json` and the current UTC date in `--as-of`. The local file contains one JSON object. Start with `{"version":1,"product":"egolint"}` for a partial report. Use the test's `fictional()` for field layout only. Do not copy its approvals, dates, identifiers or outcomes.

| Key | Source and checks |
| --- | --- |
| `product` | Match the website identifier. The tool reads site availability itself. |
| `release` | Product owner review with `product`, `version`, direct use/download `url`, public release `evidence` URL, `reviewedOn`, `validThrough`, `eligibleChannels`, public `pressKit` URL and `identityDigest`. Use ISO calendar dates. Confirm the product works and check suitability per channel. Recheck fit when a profile changes. |
| `identity` | Use the approved [Identity press-kit projection](https://github.com/egohygiene/identity/blob/47995976ae41415226bd6fb9400fbbd02777fca6/contracts/v1/press-kit-projection.schema.json). The tool reads the product ID, name, repository, tagline, source digest, approved copy, team and images. The release digest must match. Supply approved short and long descriptions. A paragraph supplies medium copy. |
| `details` | Add reviewed facts once for all channels, including tags, categories, audience, use cases, instructions, platforms, license, pricing, optional promo, maker note, demo/video, social, docs, whitepaper, changelog, privacy, security and trust links where supported. Use `role` of `maker` or `hunter`. Include only consenting public `makerIds` from the kit. |
| `details.logo` and `details.gallery[]` | Each image has `id`, `sha256`, public `url`, `width`, `height` and `bytes`. Match the kit asset ID and digest. The packet uses its media type and alt text. Review [LaunchKit](https://github.com/egohygiene/holon/blob/77ec2f42468722e38061f1067dc00656399e1223/docs/launchkit-blueprint.md) or site exports against approved assets before selecting them. |
| `history` | Append only observed events as described below. Leave empty until an event has occurred. |

The [generator](../../scripts/launch-packet.mjs) checks consistency of selected fields. Have Identity validate the full kit. A reviewer must independently confirm provenance, current approvals, licensing, attribution, image bytes and dimensions, account permissions and destination URLs. Use public HTTPS links without query strings, fragments or credentials. Keep private source material, personal contacts, tracking links, dashboard edit links and payment details out of the input.

## Choose a channel

The [v1 registry](../../contracts/launch/channels.v1.json) records dated first-party sources, eligibility, account and process, tier, backlink, moderation, updates, policy and field rules. Prices and queues reflect the public pages on each profile's `checkedOn`. Revisit the linked terms and editor before proceeding. Stop on changed requirements. Required fields reflect published constraints. Optional fields prepare useful candidates where the exact editor is unavailable. A `holds` entry always blocks readiness.

- **Product Hunt.** Follow the [form guide](https://help.producthunt.com/en/articles/17834537-4-build-your-product-page). Use a verified personal account. Give a direct product link and check for an existing product. Provide a name up to 40 characters, tagline up to 60, description up to 500, one to three launch tags, maker or hunter role, a square JPG/PNG/GIF logo up to 2 MB and at least one image showing real use. Recommended sizes are 240×240 and 1270×760 respectively. Select approved makers. Consider three images, a demo, accurate pricing and a first comment explaining why you built it and what feedback would help. The comment allows 5,000 characters. Optional promo text allows 25 and code 15.
- **Product Hunt timing.** Drafts remain unpublished. After separate approval, [schedule](https://help.producthunt.com/en/articles/17734355-3-set-your-goals-and-pick-your-launch-date) from tomorrow through 30 days ahead, checking Pacific time. Check repeat launches against the existing page and the two-month relaunch rule. [Ask for feedback](https://help.producthunt.com/en/articles/17734384-5-how-to-promote-your-launch-and-what-to-avoid). Never solicit upvotes, pay for votes, automate engagement or send mass messages.
- **Code.market.** [Author terms §14](https://code.market/page/author-terms) cover the homepage directory. Prepare title, product URL, description, square icon at least 512×512, product image and up to five categories. An owned site needs domain verification. Review price and ownership separately. Exclude sales, newsletter and ranking bids.
- **Remaining ten profiles.** Resolve each hold with an authorized reviewer. Sign-in, tier selection, dynamic forms or checkout can hide requirements. Wired Business's linked terms were unreadable during review. Never infer permission from missing instructions. For AI directories, establish actual AI functionality. Check badges, reciprocal links, fees and renewals before choosing a tier.

## Review and track

`package-ready` means the offline fields passed for this channel. It authorizes no external action. The operator needs a separate decision before creating accounts, drafts, listings, schedules, purchases, widgets or backlinks. Never collect login details here. Compare the live preview against the approved packet and stop on mismatched claims or permissions.

Record actual events in `history` with `channel`, release `version`, observation date `on` and `status`. Supported values are `draft-created`, `scheduled`, `submitted`, `listed`, `needs-changes`, `rejected`, `retired`, `stale` and `eligible-for-relaunch`. Keep events in chronological order per channel. For `listed`, include the public canonical `listing` URL on that directory. An optional `outcome` has `kind` (`feedback`, `issue-reports` or `qualified-inquiries`), nonnegative `count` and public `evidence` URL. Omit unverified outcomes. The packet preserves history and shows `lastObserved` separately from current readiness.

## Maintain the registry

For a new directory, read its official submission, pricing and policy pages. Add one unique ID and domain to the registry, record the date and sources, reuse the existing field names and add explicit holds for unknowns. Keep the shared manual-only boundary. Extend the field schema and projection only for genuinely new facts. Update the test's channel list and review date, add coverage for new limits, then run the two commands above. Existing product repositories need no directory-specific changes.
