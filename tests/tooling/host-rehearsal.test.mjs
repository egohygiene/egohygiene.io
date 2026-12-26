import assert from "node:assert/strict";
import { test } from "node:test";
import { localPlan } from "../../infra/cloudflare/plan.mjs";
import { createSite } from "../../infra/cloudflare/worker.mjs";
import { requireRehearsal } from "../../scripts/rehearse-host.mjs";

const pages = [
  { pathname: "/", file: "index.html" },
  { pathname: "/store", file: "store/index.html" },
  { pathname: "/roadmap/", file: "roadmap/index.html" },
];
const assets = [{ path: "assets/example.js", bytes: 12 }];

test("only a single explicit local target and a non-selling catalog are accepted", () => {
  const catalog = { entries: [], checkoutRoutes: [] };
  const local = ["--target", "local"];
  requireRehearsal(catalog, local);
  for (const flags of [
    [],
    [...local, ...local],
    ["--target", "production"],
    [...local, "--remote"],
    [...local, "--outDir", "dist-preview"],
  ]) {
    assert.throws(() => requireRehearsal(catalog, flags));
  }
  assert.throws(() => requireRehearsal(catalog, local, "true"), /preview/);
  assert.throws(() => requireRehearsal({ ...catalog, checkoutRoutes: [{}] }, local), /Withdraw/);
  const live = { kind: "product", purchase: { state: "live" } };
  assert.throws(() => requireRehearsal({ ...catalog, entries: [live] }, local), /non-purchasable/);
});

test("host reserves aliases and health and refuses host control files and oversize assets", () => {
  for (const path of [
    "_redirects",
    "_headers",
    ".assetsignore",
    "healthz",
    "store",
    "roadmap",
    "intelligence/roadmap",
  ]) {
    assert.throws(() => localPlan(pages, [{ path, bytes: 1 }]));
  }
  assert.throws(() => localPlan(pages, [{ path: "a.png", bytes: 25 * 1024 * 1024 + 1 }]));
  assert.throws(() => localPlan(pages, new Array(20_001).fill(assets[0])));
});

test("host keeps query bytes on canonical redirects and never forwards them or credentials to storage", async () => {
  const { routes } = localPlan(pages, assets);
  const site = createSite(routes);
  const calls = [];
  const env = {
    ASSETS: {
      fetch: async (request) => {
        calls.push([request.url, request.headers.has("cookie")]);
        return new Response("page");
      },
    },
  };
  const hit = (path) =>
    site.fetch(
      new Request(`https://example.invalid${path}`, { headers: { cookie: "demo=1" } }),
      env,
    );
  for (const [path, canonical] of [
    ["/store/", "/store"],
    ["/intelligence/roadmap", "/roadmap/"],
  ]) {
    const redirect = await hit(`${path}?q=a%2Fb&empty=`);
    assert.equal(redirect.status, 308);
    assert.equal(redirect.headers.get("location"), `${canonical}?q=a%2Fb&empty=`);
  }
  assert.equal((await hit("/store?x=1")).status, 200);
  assert.equal((await hit("/store/preview/fourthwall")).status, 404);
  assert.equal((await hit("/assets/missing.js")).status, 404);
  assert.deepEqual(calls, [
    ["https://example.invalid/store/index.html", false],
    ["https://example.invalid/404.html", false],
  ]);
  env.ASSETS.fetch = async () => new Response(null, { status: 404 });
  assert.equal((await hit("/store")).status, 502);
});
