# ADR 0019 — Private blog article and feed projections

Proposed and implemented for review under [#11](https://github.com/egohygiene/egohygiene.io/issues/11).

## Source and identity

The schema package owns the experimental v1 collection and post contract. The
private `@egohygiene/content/blog` entry point turns one reviewed collection and
an explicit UTC cutoff into an immutable article list. The CommonMark renderer
supplies the same constrained HTML to article and feed readers. Source adapters
own repository access. The package reads no clock, files, network or database.

Only public, approved articles with known AI status and eligible publication and
update dates enter the list. Synthetic source requires an explicit opt-in.
Source metadata records editorial decisions but cannot authenticate a reviewer.
Compare revisions with `assertBlogHistory` to protect stable UUIDs, original
dates, slugs and append-only corrections. Canonical URL changes need migration.

## Syndication

The article list supplies all three serializations and their alternate links.
Each item uses the same `urn:uuid:` ID, canonical URL, summary, full article
HTML, category, authors and original and modified times. The HTML carries
applicable AI disclosures, corrections, archive notices, licensing and public
source links. Serializers omit repository paths, revisions and review records.

| Method | Relative path | Content type | Format specifics |
| --- | --- | --- | --- |
| `rss()` | `feed.xml` | `application/rss+xml` | RSS 2.0 preserves `pubDate`, uses `dc:date` for updates and includes the first enclosure with known size. |
| `atom()` | `atom.xml` | `application/atom+xml` | Atom carries rights, related source, author URLs and all enclosures. |
| `json()` | `feed.json` | `application/feed+json` | [JSON Feed 1.1](https://www.jsonfeed.org/version/1.1/) carries author URLs and all attachments. Unknown sizes are omitted. |

The unpublished RSS descriptor changed from `rss.xml` to `feed.xml` to align
with [Holon #7](https://github.com/egohygiene/holon/issues/7). Consumers should
read `view.discovery` under the declared base URL. No deployed feed needs a
redirect. Preserve the UUIDs when integrating with the shared publisher under
[#184](https://github.com/egohygiene/egohygiene.io/issues/184). Holon's current
summary adapter uses canonical URL identifiers, a single author and update
timestamps. It cannot yet preserve the complete article contract.

## Verification and publication

Run `node --test tests/tooling/blog-feeds.test.mjs` from the repository root.
The tests parse each format, compare entries from the same three synthetic
articles and exercise exclusion, correction history and deterministic output.
Actual writing, public routes, publishing and deployment verification remain
separate release decisions. The package remains private at version 0.1.0.
