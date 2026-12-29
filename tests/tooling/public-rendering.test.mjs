import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdtemp, readFile, rm, symlink, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import path from "node:path";
import { test } from "node:test";

import { writePublicSite } from "../../scripts/public-site-output.mts";
import { assertDescriptiveMetadata } from "../store-qualification/commerce-metadata.ts";
import {
  inspectLocalResponses,
  inspectPublicArtifact,
  inspectPublicDocument,
} from "../store-qualification/public-rendering.mjs";

const origin = "https://egohygiene.io";
async function fixture(t, paths = ["/", "/fictional"]) {
  const root = await mkdtemp(path.join(tmpdir(), "rendering-inspection-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  const pages = paths.map((pathname) => ({
    pathname,
    metadata: {
      title: 'A "quoted" title & <tag>',
      description: 'Safe description </title><script>throw new Error("not executed")</script>',
      canonical: new URL(pathname, origin).href,
      robots: pathname === "/" ? "index,follow" : "noindex,follow",
      indexable: pathname === "/",
      reason: "Reviewed fixture policy",
      ogType: "website",
    },
  }));
  const missing = { ...pages[1].metadata, canonical: undefined };
  await writeFile(
    path.join(root, "index.html"),
    '<!doctype html><html lang="en"><head><!-- public-page-head:start --><!-- public-page-head:end --></head><body><div id="root"></div></body></html>',
  );
  await writeFile(
    path.join(root, "robots.txt"),
    `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`,
  );
  await writePublicSite(
    root,
    {
      publicOrigin: origin,
      listPublicPages: () => pages,
      renderPublicPage: async (pathname) => {
        const page = pages.find((candidate) => candidate.pathname === pathname);
        return {
          markup:
            '<nav><a href="/">Home</a></nav><main><h1>Test page</h1><p>Meaningful primary content without executing scripts.</p>' +
            (pathname === "/intelligence/" ? "<svg><title>Graph node tooltip</title></svg>" : "") +
            "</main>",
          metadata: page?.metadata ?? missing,
          status: page ? 200 : 404,
        };
      },
    },
    "a".repeat(64),
  );
  return root;
}

async function changePage(root, transform, updateHash = true) {
  const file = path.join(root, "index.html");
  const html = transform(await readFile(file, "utf8"));
  await writeFile(file, html);
  if (updateHash) {
    const receiptFile = path.join(root, "public-routes.json");
    const receipt = JSON.parse(await readFile(receiptFile, "utf8"));
    receipt.routes[0].htmlSha256 = createHash("sha256").update(html).digest("hex");
    await writeFile(receiptFile, JSON.stringify(receipt));
  }
}

test("raw inspection parses escaped metadata and matching discovery without executing scripts", async (t) => {
  const root = await fixture(t);
  const report = await inspectPublicArtifact(root);
  assert.equal(report.result, "pass");
  assert.equal(report.pages.length, 2);
  assert.deepEqual(report.sitemapUrls, [`${origin}/`]);
  assert.equal(report.pages[0].title, 'A "quoted" title & <tag>');
  assert.ok(report.pages[0].description.includes("<script>"));
});

test("descriptive candidate data cannot bypass the current site's JSON-LD gate", async (t) => {
  const root = await fixture(t);
  const descriptive = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Product and Offer glossary",
    potentialAction: { "@type": "SearchAction" },
  };
  assert.doesNotThrow(() => assertDescriptiveMetadata("/", [JSON.stringify(descriptive)]));
  await changePage(root, (html) =>
    html.replace(
      "</head>",
      `<script type="application/ld+json">${JSON.stringify(descriptive)}</script></head>`,
    ),
  );
  await assert.rejects(inspectPublicArtifact(root), /Unexpected JSON-LD in published HTML/);
});

test("JSON-LD rejects nested offers, products and checkout actions", async (t) => {
  const root = await fixture(t);
  const { pages } = await inspectPublicArtifact(root);
  const html = await readFile(path.join(root, "index.html"), "utf8");
  const inspect = (text) =>
    inspectPublicDocument(
      html.replace(
        "</body>",
        `<script type="Application/LD+JSON; profile=test">${text}</script></body>`,
      ),
      pages[0],
    );
  for (const data of [
    { "@type": "Product" },
    [{ "@graph": [{ mainEntity: { "@type": ["Thing", "https://schema.org/Offer"] } }] }],
    { itemListElement: [{ item: { "@type": "schema:AggregateOffer" } }] },
    { potentialAction: [{ "@type": "BuyAction" }] },
    { potentialAction: { "@type": "https://schema.org/OrderAction" } },
    { offers: { price: "10" } },
    { "https://schema.org/checkoutPageURLTemplate": "https://example.invalid/" },
  ]) {
    assert.throws(() => inspect(JSON.stringify(data)), /Unapproved commerce/);
  }
  assert.throws(() => inspect("{"), SyntaxError);
});

test("fictional products retain the noindex, no JSON-LD and no checkout boundary", async (t) => {
  const root = await fixture(t, ["/", "/store/products/fixture"]);
  const { pages } = await inspectPublicArtifact(root);
  const product = pages[1];
  const html = await readFile(path.join(root, product.file), "utf8");
  const inspect = (markup) =>
    inspectPublicDocument(html.replace("</main>", `${markup}</main>`), product);
  assert.throws(
    () => inspect('<script type="application/ld+json">{"@type":"WebPage"}</script>'),
    /No JSON-LD approved/,
  );
  assert.throws(
    () => inspect('<div class="store-purchase-panel"><a href="/checkout">Order now</a></div>'),
    /Unexpected purchase action/,
  );
  assert.throws(
    () =>
      inspectPublicDocument(html.replace("noindex,follow", "index,follow"), {
        ...product,
        robots: "index,follow",
      }),
    /Fictional products must not be indexed/,
  );
});

test("raw inspection preserves declared Intelligence slash URLs without accepting arbitrary slash routes", async (t) => {
  const root = await fixture(t, ["/", "/audits/", "/fictional", "/intelligence/"]);
  const report = await inspectPublicArtifact(root);
  assert.ok(
    report.pages.some((page) => page.pathname === "/audits/" && page.file === "audits/index.html"),
  );
  const receiptFile = path.join(root, "public-routes.json");
  const receipt = JSON.parse(await readFile(receiptFile, "utf8"));
  receipt.routes.find((route) => route.pathname === "/fictional").pathname = "/fictional/";
  await writeFile(receiptFile, JSON.stringify(receipt));
  await assert.rejects(inspectPublicArtifact(root), /did not match the regular expression/);
});

test("raw inspection rejects semantic damage even with a refreshed receipt hash", async (t) => {
  for (const [name, transform, expected] of [
    [
      "duplicate document title",
      (html) => html.replace("</head>", "<title>Injected second document title</title></head>"),
      /Expected one head > title/,
    ],
    [
      "duplicate canonical",
      (html) => html.replace("</head>", `<link rel="canonical" href="${origin}/"></head>`),
      /Expected one link/,
    ],
    [
      "empty primary content",
      (html) => html.replace(/<main>.*?<\/main>/, "<main></main>"),
      /Empty primary content/,
    ],
    [
      "wrong indexing",
      (html) =>
        html.replace(
          'name="robots" content="index,follow"',
          'name="robots" content="noindex,follow"',
        ),
      /noindex,follow/,
    ],
    [
      "mismatched hydration path",
      (html) => html.replace('data-prerendered-path="/"', 'data-prerendered-path="/wrong"'),
      /wrong/,
    ],
  ]) {
    await t.test(name, async (subtest) => {
      const root = await fixture(subtest);
      await changePage(root, transform);
      await assert.rejects(inspectPublicArtifact(root), expected);
    });
  }
});

test("stale hashes and uninventoried HTML fail independently", async (t) => {
  const root = await fixture(t);
  await writeFile(path.join(root, "extra.html"), "Unreviewed output");
  await assert.rejects(inspectPublicArtifact(root), /Uninventoried or missing HTML/);
  await rm(path.join(root, "extra.html"));
  await changePage(root, (html) => html.replace("Test page", "Changed page"), false);
  await assert.rejects(inspectPublicArtifact(root), /Receipt hash drift/);
});

test("sitemap, llms and robots drift fail rather than silently indexing fictional pages", async (t) => {
  for (const file of ["sitemap.xml", "llms.txt", "robots.txt"]) {
    await t.test(file, async (subtest) => {
      const root = await fixture(subtest);
      const destination = path.join(root, file);
      const text = await readFile(destination, "utf8");
      await writeFile(destination, text.replace(`${origin}/`, `${origin}/fictional`));
      await assert.rejects(inspectPublicArtifact(root));
    });
  }
});

test("receipt paths cannot escape the artifact or declare isolated previews", async (t) => {
  for (const pathname of ["/../outside", "/store/preview/fourthwall"]) {
    const root = await fixture(t);
    const destination = path.join(root, "public-routes.json");
    const receipt = JSON.parse(await readFile(destination, "utf8"));
    receipt.routes[1].pathname = pathname;
    await writeFile(destination, JSON.stringify(receipt));
    await assert.rejects(inspectPublicArtifact(root));
  }
});

test("artifact symlinks are rejected before parsing any receipt or page", async (t) => {
  const root = await fixture(t);
  await rm(path.join(root, "public-routes.json"));
  await symlink("index.html", path.join(root, "public-routes.json"));
  await assert.rejects(inspectPublicArtifact(root), /Artifact symlinks are not followed/);
});

test("HTTP inspection is loopback-only and rejects root fallback for a known deep route", async (t) => {
  const root = await fixture(t);
  const report = await inspectPublicArtifact(root);
  await assert.rejects(
    inspectLocalResponses(root, report, "https://example.invalid"),
    /loopback-only/,
  );
  const homepage = await readFile(path.join(root, "index.html"));
  const server = createServer((_request, response) => {
    response.writeHead(200, { "content-type": "text/html" });
    response.end(homepage);
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  t.after(() => new Promise((resolve) => server.close(resolve)));
  await assert.rejects(
    inspectLocalResponses(root, report, `http://127.0.0.1:${server.address().port}`),
    /differs from generated route/,
  );
});
