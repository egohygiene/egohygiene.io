import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { z } from "zod";
import { assertBlogHistory, createBlogProjection } from "../../packages/content/src/blog.ts";
import { blogCollectionSchema } from "../../packages/schemas/src/blog.ts";

const asOf = "2026-11-14T00:00:00Z";
function fixture() {
  const value = JSON.parse(readFileSync("tests/fixtures/blog/collection.json", "utf8"));
  for (const post of value.posts) post.markdown = readFileSync(post.source.path, "utf8");
  return value;
}
function project(value = fixture(), clock = asOf) {
  return createBlogProjection(value, { asOf: clock, allowSynthetic: true });
}
function parseFeeds(view) {
  const feed = JSON.parse(view.json());
  assert.equal(feed.version, "https://jsonfeed.org/version/1.1");
  assert.equal(feed.home_page_url, view.site.baseUrl);
  assert.equal(feed.title, view.site.title);
  assert.equal(feed.description, view.site.description);
  assert.equal(feed.language, view.site.language);
  assert.equal(feed.feed_url, `${view.site.baseUrl}feed.json`);
  assert.equal(feed.items.length, view.articles.length);
  for (const [index, item] of feed.items.entries()) {
    const article = view.articles[index];
    assert.equal(item.id, `urn:uuid:${article.id}`);
    assert.equal(item.url, `${view.site.baseUrl}${article.slug}/`);
    assert.equal(item.title, article.title);
    assert.equal(item.summary, article.summary);
    assert.equal(item.content_html, article.html);
    assert.equal(item.date_published, article.publishedAt);
    assert.equal(item.date_modified, article.updatedAt ?? article.publishedAt);
    assert.deepEqual(item.tags, [article.category]);
    assert.deepEqual(
      item.authors,
      article.authors.map(({ name, url }) => (url ? { name, url } : { name })),
    );
  }
  // Compare parsed XML to the same JSON entries, including values after XML decoding.
  const result = spawnSync(
    "python3",
    [
      "-c",
      `import json, sys, xml.etree.ElementTree as ET
from email.utils import parsedate_to_datetime

value = json.load(sys.stdin)
rss = ET.fromstring(value['rss'])
atom = ET.fromstring(value['atom'])
feed = value['feed']
ns = {'a':'http://www.w3.org/2005/Atom', 'c':'http://purl.org/rss/1.0/modules/content/', 'd':'http://purl.org/dc/elements/1.1/'}
assert rss.tag == 'rss' and rss.attrib['version'] == '2.0'
channel = rss.find('channel')
assert atom.tag == '{http://www.w3.org/2005/Atom}feed'
assert atom.findtext('a:id', namespaces=ns) == channel.findtext('link') == feed['home_page_url']
assert channel.findtext('title') == atom.findtext('a:title', namespaces=ns) == feed['title']
assert channel.findtext('description') == atom.findtext('a:subtitle', namespaces=ns) == feed['description']
updated = atom.findtext('a:updated', namespaces=ns)
assert parsedate_to_datetime(channel.findtext('lastBuildDate')).strftime('%Y-%m-%dT%H:%M:%SZ') == updated
assert updated == max((row['date_modified'] for row in feed['items']), default=value['asOf'])
for parent, path, mime in [(channel, 'feed.xml', 'application/rss+xml'), (atom, 'atom.xml', 'application/atom+xml')]:
    link = parent.find("a:link[@rel='self']", ns)
    assert link.attrib['type'] == mime and link.attrib['href'] == feed['home_page_url'] + path
items = channel.findall('item')
entries = atom.findall('a:entry', ns)
assert len(items) == len(entries) == len(feed['items'])
for item, entry, row in zip(items, entries, feed['items']):
    assert item.find('guid').attrib['isPermaLink'] == 'false'
    assert item.findtext('guid') == entry.findtext('a:id', namespaces=ns) == row['id']
    assert item.findtext('link') == entry.find("a:link[@rel='alternate']", ns).attrib['href'] == row['url']
    assert item.findtext('title') == entry.findtext('a:title', namespaces=ns) == row['title']
    assert item.findtext('description') == entry.findtext('a:summary', namespaces=ns) == row['summary']
    assert entry.find('a:content', ns).attrib['type'] == 'html'
    assert item.findtext('c:encoded', namespaces=ns) == entry.findtext('a:content', namespaces=ns) == row['content_html']
    assert item.findtext('category') == entry.find('a:category', ns).attrib['term'] == row['tags'][0]
    published = parsedate_to_datetime(item.findtext('pubDate')).strftime('%Y-%m-%dT%H:%M:%SZ')
    assert published == entry.findtext('a:published', namespaces=ns) == row['date_published']
    assert item.findtext('d:date', namespaces=ns) == entry.findtext('a:updated', namespaces=ns) == row['date_modified']
    assert [a.text for a in item.findall('d:creator', ns)] == [a['name'] for a in row['authors']]
    authors = [(a.findtext('a:name', namespaces=ns), a.findtext('a:uri', namespaces=ns)) for a in entry.findall('a:author', ns)]
    assert authors == [(a['name'], a.get('url')) for a in row['authors']]
    media = row.get('attachments', [])
    links = entry.findall("a:link[@rel='enclosure']", ns)
    assert len(links) == len(media)
    for link, blob in zip(links, media):
        assert link.attrib['href'] == blob['url'] and link.attrib['type'] == blob['mime_type']
        assert link.attrib['title'] == blob['title']
        assert link.get('length') == (str(blob['size_in_bytes']) if 'size_in_bytes' in blob else None)
    sized = [blob for blob in media if 'size_in_bytes' in blob]
    enclosures = item.findall('enclosure')
    assert len(enclosures) == int(bool(sized))
    if sized:
        first = sized[0]
        assert enclosures[0].attrib == {'url': first['url'], 'type': first['mime_type'], 'length': str(first['size_in_bytes'])}`,
    ],
    {
      input: JSON.stringify({ rss: view.rss(), atom: view.atom(), feed, asOf: view.asOf }),
      encoding: "utf8",
    },
  );
  assert.equal(result.status, 0, result.stderr);
  return feed.items;
}

test("three repository-backed synthetic categories require explicit fixture consumption", () => {
  const source = fixture();
  assert.deepEqual(
    source.posts.map((post) => post.category),
    ["essay", "release-update", "research-note"],
  );
  assert.throws(() => createBlogProjection(source, { asOf }), /Synthetic/u);
  const view = project(source);
  assert.equal(parseFeeds(view).length, 3);
  const empty = { ...source, origin: "authored", posts: [] };
  assert.equal(createBlogProjection(empty, { asOf }).articles.length, 0);
  assert.deepEqual(parseFeeds(createBlogProjection(empty, { asOf })), []);
});

test("private, draft, pending, future and undisclosed entries never reach articles or feeds", () => {
  for (const change of [
    (post) => {
      post.visibility = "private";
    },
    (post) => {
      post.publication = "draft";
    },
    (post) => {
      post.review.status = "pending";
    },
    (post) => {
      post.publishedAt = "2026-12-01T00:00:00Z";
    },
    (post) => {
      post.updatedAt = "2026-12-01T00:00:00Z";
    },
    (post) => {
      post.aiAssistance.status = "unknown";
    },
  ]) {
    const source = fixture();
    change(source.posts[0]);
    const view = project(source);
    assert.equal(view.get("synthetic-essay"), undefined);
    assert.doesNotMatch(view.rss() + view.atom() + view.json(), /synthetic-essay/u);
    assert.equal(parseFeeds(view).length, 2);
  }
});

test("reviewed schedules use the explicit clock and archived posts retain a visible notice", () => {
  const source = fixture();
  source.posts[0].publication = "scheduled";
  source.posts[0].publishedAt = "2026-11-15T00:00:00Z";
  assert.equal(project(source).get("synthetic-essay"), undefined);
  assert.ok(project(source, "2026-11-15T00:00:00Z").get("synthetic-essay"));
  source.posts[1].publication = "archived";
  source.posts[1].archivalNote = "Synthetic archive notice.";
  assert.match(
    project(source).get("synthetic-release").html,
    /Archived: Synthetic archive notice/u,
  );
});

test("RSS, Atom and JSON Feed agree on dates, disclosures, authors and attachments", () => {
  const source = fixture();
  const post = source.posts[0];
  post.title = 'A & <title> "quoted"';
  post.updatedAt = "2026-11-10T12:00:00Z";
  post.corrections = [
    { id: "first-correction", at: post.updatedAt, summary: "Corrected & explained <safely>." },
  ];
  post.summary = "Line one & two\r\nMore context.";
  post.authors.push({
    id: "other",
    name: "Café & <Co>",
    url: "https://example.invalid/authors/other/",
  });
  post.media = [
    {
      url: "https://example.invalid/other.webp",
      mimeType: "image/webp",
      alt: "No recorded length",
      byteLength: null,
    },
    {
      url: "https://example.invalid/cover.png",
      mimeType: "image/png",
      alt: "Synthetic cover",
      byteLength: 123,
    },
  ];
  const view = project(source);
  const items = parseFeeds(view);
  assert.equal(new Set(items.map((item) => item.id)).size, 3);
  const item = items.find(({ id }) => id === `urn:uuid:${post.id}`);
  assert.equal(item.date_published, post.publishedAt);
  assert.equal(item.date_modified, post.updatedAt);
  assert.match(item.content_html, /AI assistance:/u);
  assert.match(item.content_html, /Corrections/u);
  assert.match(item.content_html, /Corrected &amp; explained &lt;safely&gt;/u);
  assert.match(item.content_html, /Apache-2.0/u);
  assert.ok(item.content_html.includes(post.source.url));
  assert.ok(item.content_html.includes(post.license.url));
  assert.deepEqual(item.attachments, [
    { url: post.media[0].url, mime_type: "image/webp", title: post.media[0].alt },
    {
      url: post.media[1].url,
      mime_type: "image/png",
      title: post.media[1].alt,
      size_in_bytes: 123,
    },
  ]);
  assert.doesNotMatch(
    view.rss() + view.atom() + view.json(),
    /synthetic-review|tests\/fixtures|a{40}/u,
  );
  assert.deepEqual(view.discovery, [
    {
      rel: "alternate",
      type: "application/rss+xml",
      href: `${view.site.baseUrl}feed.xml`,
      title: `${view.site.title} RSS`,
    },
    {
      rel: "alternate",
      type: "application/atom+xml",
      href: `${view.site.baseUrl}atom.xml`,
      title: `${view.site.title} Atom`,
    },
    {
      rel: "alternate",
      type: "application/feed+json",
      href: `${view.site.baseUrl}feed.json`,
      title: `${view.site.title} JSON Feed`,
    },
  ]);
  assert.equal(view.sitemap.length, 3);
});

test("projections are deterministic, deeply immutable and detached from source objects", () => {
  const source = fixture();
  const view = project(source);
  const reversed = fixture();
  reversed.posts.reverse();
  assert.equal(view.rss(), project(reversed).rss());
  assert.equal(view.atom(), project(reversed).atom());
  assert.equal(view.json(), project(reversed).json());
  source.posts[0].authors[0].name = "Mutated original";
  assert.equal(view.get("synthetic-essay").authors[0].name, "Synthetic Fixture Author");
  assert.throws(() => {
    view.get("synthetic-essay").authors[0].name = "Mutate";
  }, TypeError);
  assert.throws(() => view.articles.pop(), TypeError);
});

test("explicit history comparison preserves GUID, canonical URL, dates and corrections", () => {
  const previous = fixture();
  const next = fixture();
  const post = next.posts[0];
  post.markdown += "\nA corrected synthetic paragraph.\n";
  post.updatedAt = "2026-11-10T12:00:00Z";
  post.corrections.push({ id: "correction", at: post.updatedAt, summary: "Synthetic correction." });
  assert.doesNotThrow(() => assertBlogHistory(previous, next));
  assert.equal(project(previous).get(post.slug).guid, project(next).get(post.slug).guid);
  assert.equal(
    project(previous).get(post.slug).publishedAt,
    project(next).get(post.slug).publishedAt,
  );
  for (const change of [
    (value) => {
      value.site.baseUrl = "https://example.invalid/moved/";
    },
    (value) => {
      value.posts[0].publishedAt = "2026-11-02T12:00:00Z";
    },
    (value) => {
      value.posts[0].slug = "moved-post";
    },
    (value) => {
      value.posts[0].corrections = [];
    },
  ]) {
    const mutated = structuredClone(next);
    change(mutated);
    assert.throws(() => assertBlogHistory(next, mutated));
  }
  const backwards = structuredClone(next);
  backwards.posts[0].updatedAt = "2026-11-09T12:00:00Z";
  backwards.posts[0].corrections = [];
  assert.throws(() => assertBlogHistory(next, backwards));
  const metadataOnly = fixture();
  metadataOnly.posts[0].updatedAt = "2026-11-10T12:00:00Z";
  const earlier = structuredClone(metadataOnly);
  earlier.posts[0].updatedAt = "2026-11-09T12:00:00Z";
  assert.throws(() => assertBlogHistory(metadataOnly, earlier), /backwards/u);
});

test("constrained Markdown and XML escaping preserve text without executable HTML", () => {
  const source = fixture();
  source.posts[0].markdown = '<script>alert("fixture")</script>\n\n[unsafe](javascript:alert(1))';
  const view = project(source);
  assert.doesNotMatch(view.get("synthetic-essay").html, /<script|href="javascript:/u);
  assert.match(view.get("synthetic-essay").html, /(?:&lt;|&#x3C;)script/iu);
  parseFeeds(view);
});

test("scheduled publication cannot bypass the existing identity and history contract", () => {
  const previous = fixture();
  previous.posts[0].publication = "scheduled";
  assert.ok(project(previous).get(previous.posts[0].slug));
  for (const change of [
    (post) => {
      post.slug = "changed-scheduled-slug";
    },
    (post) => {
      post.publishedAt = "2026-11-12T00:00:00Z";
    },
    (post) => {
      post.id = "00000000-0000-4000-8000-000000000099";
    },
  ]) {
    const next = structuredClone(previous);
    change(next.posts[0]);
    assert.throws(() => assertBlogHistory(previous, next), /migration/u);
  }
});

test("malformed drafts, dates, duplicates, XML controls and unreviewable approvals fail", () => {
  for (const change of [
    (value) => {
      value.posts[0].publication = "draft";
      value.posts[0].title = "";
    },
    (value) => {
      value.posts[0].publishedAt = "2026-02-30T12:00:00Z";
    },
    (value) => {
      value.posts.push({ ...value.posts[0] });
    },
    (value) => {
      value.posts[0].markdown += "\u0000";
    },
    (value) => {
      value.posts[0].review.reference = null;
    },
  ]) {
    const source = fixture();
    change(source);
    assert.throws(() => project(source));
  }
});

test("checked blog JSON Schema stays generated from the runtime contract owner", () => {
  const schema = JSON.parse(readFileSync("packages/schemas/schemas/blog.schema.json", "utf8"));
  assert.deepEqual(schema, z.toJSONSchema(blogCollectionSchema));
});
