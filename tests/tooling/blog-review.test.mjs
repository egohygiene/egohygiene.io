import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { JSDOM } from "jsdom";
import { reviewBlog } from "../../scripts/review-blog.mjs";

const options = { allowSynthetic: true, asOf: "2026-12-29T00:00:00Z" };
function example() {
  const source = JSON.parse(readFileSync("tests/fixtures/blog/collection.json", "utf8"));
  for (const post of source.posts) post.markdown = readFileSync(post.source.path, "utf8");
  return source;
}

test("all reviewed article routes and feed links resolve within one snapshot", () => {
  const input = example();
  input.posts[0].title = "A & B </title><script>bad()</script>";
  const files = reviewBlog(input, options);
  assert.equal(files.size, 7);
  for (const [url, { type, body }] of files) {
    if (type !== "text/html") continue;
    const { window } = new JSDOM(body, { url });
    try {
      const d = window.document;
      assert.equal(d.querySelectorAll("main h1").length, 1);
      assert.equal(d.querySelector("script"), null);
      assert.equal(d.querySelector('meta[name="robots"]').content, "noindex,nofollow");
      assert.equal(d.querySelector('link[rel="canonical"]').href, url);
      assert.equal(d.querySelector('meta[property="og:url"]').content, url);
      const feeds = d.querySelectorAll('link[rel="alternate"]');
      assert.equal(feeds.length, 3);
      for (const feed of feeds) assert.equal(files.get(feed.href)?.type, feed.type);
      for (const anchor of d.querySelectorAll("a")) {
        if (anchor.href.startsWith(input.site.baseUrl))
          assert.ok(files.has(anchor.href), anchor.href);
      }
    } finally {
      window.close();
    }
  }
  input.posts.reverse();
  assert.deepEqual(reviewBlog(input, options), files);
});

test("an empty collection produces no artifact and no alternate links", () => {
  const input = example();
  assert.equal(reviewBlog(input, { ...options, asOf: "2026-01-01T00:00:00Z" }).size, 0);
  for (const post of input.posts) post.visibility = "private";
  assert.equal(reviewBlog(input, options).size, 0);
});
test("prevent unreviewed origins and accidental fixture use", () => {
  const input = example();
  assert.throws(() => reviewBlog(input, { asOf: options.asOf }), /Synthetic/);
  input.site.baseUrl = "https://example.org/blog/";
  assert.throws(() => reviewBlog(input, options), /Unreviewed/);
});
