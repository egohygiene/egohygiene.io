/** Trace real browser requests against a local production artifact, never a live website. */
import assert from "node:assert/strict";
import { readFile, realpath } from "node:fs/promises";
import { extname, join, resolve, sep } from "node:path";
import { gzipSync } from "node:zlib";
import { chromium } from "@playwright/test";

const root = await realpath(resolve(process.argv[2] ?? "apps/egohygiene.io/dist"));
const origin = "https://shop.invalid";
const pages = new Map(
  JSON.parse(await readFile(join(root, "public-routes.json"), "utf8")).routes.map(
    ({ pathname, file }) => [pathname, file],
  ),
);
const types = {
  ".js": "text/javascript",
  ".css": "text/css",
  ".html": "text/html",
  ".woff2": "font/woff2",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".webmanifest": "application/manifest+json",
};
const paths = [
  "/store",
  "/store/incompris",
  "/store/collections/static-bloom-collection",
  "/store/products/static-bloom-mug",
  "/intelligence/dashboard/",
];
const browser = await chromium.launch();
const report = [];
try {
  for (const width of [390, 1280])
    for (const pathname of paths) {
      const context = await browser.newContext({
        viewport: { width, height: 850 },
        serviceWorkers: "block",
        hasTouch: width === 390,
      });
      try {
        const requests = [];
        const errors = [];
        await context.route("**/*", async (route) => {
          try {
            const url = new URL(route.request().url());
            assert.equal(url.origin, origin);
            assert.equal(route.request().method(), "GET");
            const local = await realpath(join(root, pages.get(url.pathname) ?? url.pathname));
            assert(local.startsWith(root + sep));
            const body = await readFile(local);
            const ext = extname(local);
            assert(types[ext], ext);
            if (ext === ".js" || ext === ".css")
              requests.push({
                path: url.pathname,
                bytes: body.length,
                gzip: gzipSync(body, { level: 9 }).length,
              });
            await route.fulfill({ body, contentType: types[ext] });
          } catch (error) {
            errors.push(String(error));
            await route.abort();
          }
        });
        const page = await context.newPage();
        page.on("pageerror", (error) => errors.push(error.message));
        await page.goto(origin + pathname, { waitUntil: "networkidle" });
        await page.locator("main h1").first().waitFor();
        assert.deepEqual(errors, []);
        assert(
          requests.some((r) => r.path.endsWith(".js")) &&
            requests.some((r) => r.path.endsWith(".css")),
        );
        assert(
          await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
          pathname,
        );
        report.push({
          pathname,
          width,
          bytes: requests.reduce((a, b) => a + b.bytes, 0),
          gzip: requests.reduce((a, b) => a + b.gzip, 0),
          requests,
        });
      } finally {
        await context.close();
      }
    }
} finally {
  await browser.close();
}
process.stdout.write(JSON.stringify(report, null, 2) + "\n");
