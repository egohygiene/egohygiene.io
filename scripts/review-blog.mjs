/** An isolated feed reader rehearsal. No files are copied to the public website. */
import { createHash } from "node:crypto";
import { mkdir, mkdtemp, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { createBlogProjection } from "../packages/content/src/blog.ts";

const escapeHtml = (value) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const css = `html{color-scheme:light dark}body{font:1.1rem/1.65 system-ui;max-width:42rem;margin:auto;padding:1.4rem;overflow-wrap:anywhere}a{color:inherit;text-underline-offset:.2em}a:focus-visible{outline:.2rem solid currentColor;outline-offset:.25rem}main{margin-block:3rem}h1,h2{line-height:1.18;letter-spacing:-.025em}h1{font-size:clamp(2rem,7vw,3.2rem)}li{padding-block:.45em}nav{border-block-start:1px solid;padding-block:1rem}img{max-width:100%}pre{overflow:auto}`;

export function reviewBlog(input, options) {
  const view = createBlogProjection(input, options);
  const files = new Map();
  if (!view.articles.length) return files;
  const { baseUrl, title, description, language } = view.site;
  const allowed =
    input.origin === "synthetic"
      ? "https://example.invalid/blog/"
      : "https://egohygiene.io/articles/";
  if (baseUrl !== allowed) throw new Error("Unreviewed site address");
  const formats = new Map([
    ["application/rss+xml", view.rss()],
    ["application/atom+xml", view.atom()],
    ["application/feed+json", view.json()],
  ]);
  for (const { href, type } of view.discovery) {
    if (!formats.has(type) || !href.startsWith(baseUrl) || files.has(href))
      throw new Error("Unexpected feed discovery");
    files.set(href, { type, body: formats.get(type) });
    formats.delete(type);
  }
  if (formats.size) throw new Error("Incomplete feed discovery");
  const discovery = view.discovery
    .map(
      (item) =>
        `<link rel="alternate" type="${item.type}" href="${escapeHtml(item.href)}" title="${escapeHtml(item.title)}">`,
    )
    .join("");
  const feeds = view.discovery
    .map((item) => `<li><a href="${escapeHtml(item.href)}">${escapeHtml(item.title)}</a></li>`)
    .join("");
  function addPage(url, heading, summary, content) {
    const body = `<!doctype html><html lang="${language}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex,nofollow"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'"><title>${escapeHtml(heading)}</title><link rel="canonical" href="${escapeHtml(url)}"><meta name="description" content="${escapeHtml(summary)}"><meta property="og:title" content="${escapeHtml(heading)}"><meta property="og:description" content="${escapeHtml(summary)}"><meta property="og:url" content="${escapeHtml(url)}">${discovery}<style>${css}</style></head><body><header>Local editorial review · Unpublished</header><main><h1>${escapeHtml(heading)}</h1>${content}</main><nav aria-label="Feeds"><ul>${feeds}</ul></nav></body></html>`;
    files.set(url, { type: "text/html", body });
  }
  const list = view.articles
    .map(
      (post) =>
        `<li><a href="${escapeHtml(post.canonicalUrl)}">${escapeHtml(post.title)}</a> · ${post.publishedAt.slice(0, 10)}<br>${escapeHtml(post.summary)}</li>`,
    )
    .join("");
  addPage(baseUrl, title, description, `<p>${escapeHtml(description)}</p><ul>${list}</ul>`);
  for (const post of view.articles) {
    const authors = post.authors.map((author) => escapeHtml(author.name)).join(", ");
    const article = post.html.replaceAll("<h1>", "<h2>").replaceAll("</h1>", "</h2>");
    addPage(
      post.canonicalUrl,
      post.title,
      post.summary,
      `<p>${authors} · <time datetime="${post.publishedAt}">${post.publishedAt.slice(0, 10)}</time></p><article>${article}</article><p><a href="${baseUrl}">All articles</a></p>`,
    );
  }
  return files;
}

if (import.meta.main) {
  const input = JSON.parse(await readFile("tests/fixtures/blog/collection.json", "utf8"));
  if (input.origin !== "synthetic") throw new Error("Use the synthetic collection only");
  for (const post of input.posts) {
    const path = `tests/fixtures/blog/${post.slug}.md`;
    if (!/^[a-z][a-z0-9-]*$/u.test(post.slug) || post.source.path !== path)
      throw new Error("Invalid fixture path");
    post.markdown = await readFile(path, "utf8");
  }
  const asOf = "2026-12-29T00:00:00Z";
  const files = reviewBlog(input, { asOf, allowSynthetic: true });
  await mkdir(".cache", { recursive: true });
  const out = await mkdtemp(".cache/blog-review-");
  const records = [];
  for (const [url, { type, body }] of files) {
    const path = new URL(url).pathname.slice(1) + (url.endsWith("/") ? "index.html" : "");
    const file = join(out, path);
    await mkdir(join(file, ".."), { recursive: true });
    await writeFile(file, body, { flag: "wx" });
    records.push({ url, path, type, digest: createHash("sha256").update(body).digest("hex") });
  }
  await writeFile(join(out, "review.json"), JSON.stringify({ asOf, records }, null, 2) + "\n");
  console.log(out);
}
