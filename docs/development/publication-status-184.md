# Website publication status · #184

All 25 mechanisms in [Hygiene #134](https://github.com/egohygiene/hygiene/issues/134)
are selected for [this site](https://github.com/egohygiene/egohygiene.io/issues/184).
This 2026-12-29 review enables no new output. The normal React/Vite build at
[ce9b015](https://github.com/egohygiene/egohygiene.io/commit/ce9b0151b5dcf31fe392f565cc160b83c36e7ffa)
targets `https://egohygiene.io/` at the origin root. Its
[route declarations](../../apps/egohygiene.io/src/content/publication.ts) and
[renderer](../../scripts/public-site-output.mts) produce 45 pages, ten sitemap
entries and a separate noindex 404. The [host rehearsal](host-rehearsal.md)
is local. #89 still needs to establish origin control and deployed behavior.

## Evidence and owners

[Hygiene’s proposed 1.0.0-alpha.5 profile](https://github.com/egohygiene/hygiene/blob/ae804ceae733d8db58889ccdc7656e9f54308016/catalog/agent-ready-web-profile.json)
is the revision pinned by [Holon’s generator](https://github.com/egohygiene/holon/blob/77ec2f42468722e38061f1067dc00656399e1223/tools/publication/publish.mjs).
The full #134 extension remains open. [Holon #7](https://github.com/egohygiene/holon/issues/7)
owns shared generation and [#10](https://github.com/egohygiene/holon/issues/10)
provides W12–W13. Their [coverage register](https://github.com/egohygiene/holon/blob/77ec2f42468722e38061f1067dc00656399e1223/tools/publication/coverage.mjs)
includes deferred work. The website owns integration, #115 gathers public facts
and #89 owns delivery. **Local** means present in the normal artifact.
**Review** means tooling only. **Pending** means absent from that artifact.
Missing facts block publication. No exemption has been approved.

| ID | Site state and responsible input owner | Required evidence or permitted absence |
| --- | --- | --- |
| W01 | Local · site [robots.txt](../../apps/egohygiene.io/public/robots.txt) allows all and links the sitemap | #115 reviews distinct AI rules and documented crawler tokens. Omit unapproved groups. |
| W02 | Local · site sitemap contains ten indexable canonicals | Keep excluded routes out and omit unknown modification times. Holon’s documentation subset cannot replace it. |
| W03 | Local · site canonical links on all 45 pages | Match exact path spelling across HTML, redirects and alternatives. |
| W04 | Review · #34 catalog and website Product/Offer projection below | Withhold unapproved entities and unsupported offers. No JSON-LD in the baseline. |
| W05 | Local · site Open Graph and summary cards on all 45 pages | Only Heartburst has an image. Omit unapproved media and verify image URLs and alt text. |
| W06 | Local · site [icon links](../../apps/egohygiene.io/index.html) and [mark provenance](../../apps/egohygiene.io/public/icons/NOTICE.txt) | Verify actual ICO, PNG and touch icon paths, formats and dimensions. |
| W07 | Review · #11 RSS 2.0 | Require approved entries, author, dates, revision and autodiscovery. Keep all three feeds absent until ready. |
| W08 | Review · #11 Atom 1.0 | Match RSS identities, content and timestamps on the same selection. |
| W09 | Pending · #11 local JSON Feed 1.1 projection next | Compare with parsed XML feeds and the same canonical pages. |
| W10 | Pending · #115 credits | Require opt-in names and roles, correction and removal route, and one reviewed repository and site record. |
| W11 | Local · site [llms.txt](../../apps/egohygiene.io/public/llms.txt) links home | Review curation, links and Holon v2 compatibility with the v2.1 proposal flagged in #134. |
| W12 | Pending · site corpus and Holon #10 llms-full.txt | Omit the whole aggregate without root control, eligible pages or sufficient byte budget. Record the reason and coverage. |
| W13 | Pending · site Markdown and Holon #10 | Link equivalent static alternatives back to canonicals. Record unsupported pages. Test Accept and Vary if negotiating. |
| W14 | Pending · #115 security contact | Require monitored HTTPS reporting and current RFC 9116 expiry at delivery for `/.well-known/security.txt`. |
| W15 | Pending · #115 trust relationships | Review controlled identities against JournalList for `/.well-known/trust.txt` and `/trust.txt`. |
| W16 | Pending · site entitymap.json | Require reviewed public entities, relationships and source evidence. |
| W17 | Pending · site entitymap.html | Render the same W16 records and verify both views agree. |
| W18 | Pending · #115 rights policy | Confirm explicit TDMRep decisions and supported delivery forms. Infer no reservation from robots rules. |
| W19 | Pending · #89 IndexNow | Prepare deterministic changed URLs and dry run. Verify the real host and key before separately enabling submissions. |
| W20 | Local · site [web manifest](../../apps/egohygiene.io/public/site.webmanifest) | Check root-relative resolution of ID, scope, start URL and both icons. No offline claim. |
| W21 | Pending · site API inventory | Review RFC 9727 `/.well-known/api-catalog` and actual public API links. Allow documented absence if none exist. Revisit on API launch. |
| W22 | Pending · #115 web advertising inventory | Review sellers for ads.txt or record absence. Revisit on any seller change. |
| W23 | Pending · #115 app and developer-domain inventory | Review app-ads.txt independently. Revisit absence on app, domain or seller changes. |
| W24 | Pending · site and Holon #7 experiment | Include the required cat reference in `/.well-known/cats.txt` and disclose experimental limits. |
| W25 | Blocked · Hygiene and site `blocked_missing_contract` | Identify an actual ai-crawler.txt consumer or version a project experiment before emitting hints. Revisit when #134 defines one. |

For W21–W23 retain evidence, owner, reason, review date and revisit trigger
for any non-applicability. [Holon’s advertising options](https://github.com/egohygiene/holon/blob/77ec2f42468722e38061f1067dc00656399e1223/docs/site-discovery.md)
require separate review digests. Only an explicit no-seller decision emits
the IAB sentinel. Non-applicability emits nothing. Real seller rows require
additional generator support.

## Integration checks

- [W04 review v1](../../scripts/product-discovery.mts) compares the visible
  page with a current catalog v3 listing and approved media. Product and Offer
  IDs use the canonical URL plus product and route IDs respectively. The
  [synthetic tests](../../tests/store/product-discovery.test.ts) cover unavailable
  products and a human checkout. Require matching provider evidence, seller,
  availability, price, currency and disclosures for an Offer. Policy links
  accompany the review separately. Reject unknown versions and keep evidence
  private. #38 still needs a real listing. Executable actions stay with #31.
- Preserve [#11’s article contract](blog-feed-foundation-11.md). Holon emits
  summaries with URL IDs for site updates. Articles use UUIDs and full HTML.
  Review that distinction before connecting either feed set. Holon also
  expects directory paths where this site uses canonicals such as `/about`.
  Preserve existing URLs and reconcile path handling before adoption.
- Pin a compatible [Relay #16](https://github.com/egohygiene/relay/issues/16)
  validator before claiming conformance. Reproduce the same approved revision,
  clock and file digests locally and in CI. Reject stale, conflicting, draft,
  private Garden and synthetic inputs. Check schema, links, feed parity,
  contact expiry, policy and source equivalence. Bind deployed HTTP status,
  MIME types, headers and cache behavior to the exact build and deployment.
  Record merged, generated, published and verified states separately. Roll
  back files, headers and caches together while honoring withdrawn consent.
