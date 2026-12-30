import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import test from "node:test";
import { products } from "../../apps/egohygiene.io/src/content/products.ts";
import registry from "../../contracts/launch/channels.v1.json" with { type: "json" };
import { launchPacket, readRegistry } from "../../scripts/launch-packet.mjs";

const asOf = "2026-12-30";
const product = {
  identifier: "example",
  name: "Example Tool",
  description: "A synthetic project.",
  category: "engineering",
  repositoryUrl: "https://example.invalid/source",
  status: "available",
  path: "/example",
};
const releaseUrl = "https://example.invalid/";
const ph = "product-hunt";
const code = "code-market";

function fictional() {
  const approval = { id: "fixture-approval", subject: "synthetic test only" };
  const identityDigest = "a".repeat(64);
  const logo = {
    id: "icon",
    url: `${releaseUrl}icon.png`,
    sha256: "b".repeat(64),
    width: 512,
    height: 512,
    bytes: 3200,
  };
  const gallery = {
    id: "screen",
    url: `${releaseUrl}screen.png`,
    sha256: "c".repeat(64),
    width: 1270,
    height: 760,
    bytes: 51000,
  };
  return {
    version: 1,
    product: product.identifier,
    release: {
      product: product.identifier,
      version: "1.0.0",
      url: releaseUrl,
      evidence: `${releaseUrl}release`,
      reviewedOn: asOf,
      validThrough: "2027-01-31",
      eligibleChannels: [ph, code],
      pressKit: `${releaseUrl}press`,
      identityDigest,
    },
    identity: {
      schema: "identity.press-kit/v1",
      project: {
        id: product.identifier,
        kind: "product",
        repository: product.repositoryUrl,
        displayName: product.name,
        tagline: "A small example",
      },
      source: { digest: identityDigest },
      boilerplates: ["short", "paragraph", "long"].map((kind) => ({
        kind,
        text: `Reviewed ${kind} text`,
        approval,
      })),
      team: [
        { id: "one", name: "Example Maker", approval },
        { id: "two", name: "omitted-person", approval },
      ],
      contacts: [{ value: "omitted-contact" }],
      assets: [logo, gallery].map(({ id, sha256 }) => ({
        id,
        sha256,
        approval,
        altText: "Sample image",
        mediaType: "image/png",
        origin: "omitted-source",
      })),
    },
    details: {
      logo,
      gallery: [gallery],
      role: "maker",
      makerIds: ["one"],
      tags: ["Testing"],
      categories: ["Development"],
      makerNote: "What could be clearer?",
    },
    history: [],
  };
}

function channel(input, key = ph) {
  return launchPacket(product, asOf, input).channels.find((item) => item.channel === key);
}

test("all requested channels have first-party evidence and one manual-only decision", () => {
  const rows = readRegistry(registry);
  assert.deepEqual(
    rows.map((row) => row.id),
    [
      ph,
      "findly",
      "twelve",
      "wired-business",
      "startup-fame",
      code,
      "uneed",
      "dang",
      "taaft",
      "alternativeto",
      "fazier",
      "launchigniter",
    ],
  );
  assert.ok(rows.every((row) => row.checkedOn <= asOf));
  for (const change of [
    (value) => {
      value.automation = "submit";
    },
    (value) => value.channels.push(value.channels[0]),
    (value) => value.channels.push({ ...value.channels[0], id: "duplicate" }),
    (value) => {
      value.channels[0].sources = ["https://other.invalid/"];
    },
    (value) => {
      value.channels[0].submit = "https://www.producthunt.com.example.invalid/";
    },
    (value) => {
      value.channels[0].required = ["madeUp"];
    },
    (value) => {
      value.channels[1].holds = [];
    },
  ]) {
    const value = structuredClone(registry);
    change(value);
    assert.throws(() => readRegistry(value));
  }
});

test("website dry runs project public facts without inventing direct links or launch readiness", () => {
  for (const item of products) {
    const packet = launchPacket(item, asOf);
    assert.equal(packet.product, item.identifier);
    assert.equal(packet.facts.name, item.name);
    assert.equal(packet.facts.short, item.description);
    assert.equal(packet.facts.url, undefined);
    assert.equal(packet.facts.version, undefined);
    assert.equal(packet.siteProfile, `https://egohygiene.io${item.path}`);
    assert.equal(packet.mode, "dry-run");
    assert.equal(packet.readiness, "not-ready");
    assert.ok(
      packet.channels.every(
        (row) => row.preparation === "prerequisites-missing" && row.lastObserved === null,
      ),
    );
  }
});

test("an explicitly fictional reviewed product projects only selected public facts into two distinct packets", () => {
  const input = fictional();
  const packet = launchPacket(product, asOf, input);
  assert.deepEqual(packet, launchPacket(product, asOf, input));
  assert.doesNotMatch(JSON.stringify(packet), /omitted-/u);
  assert.equal(packet.automation, "manual-only");
  assert.deepEqual(
    packet.channels.filter((row) => row.preparation === "package-ready").map((row) => row.channel),
    [ph, code],
  );
  const hunt = channel(input);
  assert.deepEqual(hunt.fields.makers, ["Example Maker"]);
  assert.equal(hunt.fields.short, "Reviewed short text");
  assert.equal(hunt.fields.logo.alt, "Sample image");
  assert.deepEqual(hunt.fields.tags, ["Testing"]);
  assert.equal(hunt.fields.categories, undefined);
  assert.deepEqual(channel(input, code).fields.categories, ["Development"]);
  assert.equal(channel(input, code).fields.makers, undefined);
  assert.equal(channel(input, code).fields.short, hunt.fields.short);
  assert.deepEqual(hunt.history, []);
});

test("channel limits, incomplete facts, unavailable product and expired evidence block readiness", () => {
  const sample = fictional();
  const rows = launchPacket({ ...product, status: "development" }, asOf, sample).channels;
  assert.ok(rows.every((row) => row.preparation === "prerequisites-missing"));
  for (const change of [
    (value) => {
      value.release.validThrough = "2026-12-28";
    },
    (value) => {
      value.release.reviewedOn = "2026-12-29";
    },
    (value) => {
      value.release.reviewedOn = "2027-01-01";
    },
    (value) => {
      value.release.eligibleChannels = [code];
    },
    (value) => {
      value.identity.project.tagline = "x".repeat(61);
    },
    (value) => {
      value.identity.boilerplates[0].text = "x".repeat(501);
    },
    (value) => {
      value.details.tags = ["one", "two", "three", "four"];
    },
    (value) => {
      value.details.tags = [];
    },
    (value) => {
      value.details.logo.width = 480;
    },
    (value) => {
      value.details.logo.bytes = 2000001;
    },
    (value) => {
      value.identity.assets[0].mediaType = "image/webp";
    },
    (value) => {
      value.details.makerIds = [];
    },
    (value) => {
      delete value.details.gallery;
    },
    (value) => {
      delete value.details.role;
    },
  ]) {
    const input = fictional();
    change(input);
    assert.equal(channel(input).preparation, "prerequisites-missing");
  }
  sample.details.promo = { offer: "expired", code: "x", endsOn: "2026-12-29" };
  assert.equal(channel(sample).preparation, "prerequisites-missing");
  assert.equal(channel(sample, code).preparation, "package-ready");
  delete sample.details.promo;
  sample.details.logo.width = sample.details.logo.height = 240;
  assert.equal(channel(sample).preparation, "package-ready");
  assert.equal(channel(sample, code).preparation, "prerequisites-missing");
});

test("reject unexpected inputs, copied approvals, unknown assets and credential-bearing URLs", () => {
  for (const change of [
    (value) => {
      value.details.apiKey = "x";
    },
    (value) => {
      value.release.product = "other";
    },
    (value) => {
      value.identity.project.repository = "https://other.invalid/source";
    },
    (value) => {
      value.identity.project.id = "other";
    },
    (value) => {
      value.identity.source.digest = "b".repeat(64);
    },
    (value) => {
      delete value.identity.assets[0].approval;
    },
    (value) => {
      value.details.logo.sha256 = "c".repeat(64);
    },
    (value) => {
      value.details.makerIds = ["unknown"];
    },
    (value) => {
      value.details.promo = { offer: "offer", code: "x".repeat(16) };
    },
    (value) => {
      value.details.role = "admin";
    },
    (value) => {
      value.release.url = "https://example.invalid/?key=x";
    },
    (value) => {
      value.release.url = "https://name:secret@example.invalid/";
    },
    (value) => {
      value.release.url = "http://example.invalid/";
    },
  ]) {
    const input = fictional();
    change(input);
    assert.throws(() => channel(input));
  }
});

test("preserve observed history independently of readiness and validate listing hosts and chronology", () => {
  const input = fictional();
  const record = {
    channel: ph,
    status: "listed",
    on: asOf,
    version: "0.9.0",
    listing: "https://www.producthunt.com/products/synthetic-example",
    outcome: { kind: "feedback", count: 2, evidence: "https://example.invalid/notes" },
  };
  input.history = [
    { channel: ph, status: "submitted", on: "2026-12-29", version: "0.9.0" },
    record,
  ];
  assert.deepEqual(channel(input).lastObserved, record);
  assert.equal(channel(input, code).lastObserved, null);
  for (const change of [
    { listing: undefined },
    { listing: "https://producthunt.com.other.invalid/abc" },
    { listing: "https://www.producthunt.com/" },
    { listing: "https://www.producthunt.com/posts/new" },
    { on: "2026-12-01" },
    { on: "2027-01-01" },
    { channel: "other" },
  ]) {
    input.history[1] = { ...record, ...change };
    assert.throws(() => channel(input));
  }
});

test("the CLI emits a report, never accepts a submit command", () => {
  const run = (...args) =>
    spawnSync(
      process.execPath,
      ["scripts/launch-packet.mjs", "--product", products[0].identifier, "--as-of", asOf, ...args],
      { encoding: "utf8" },
    );
  const report = run();
  assert.equal(report.status, 0, report.stderr);
  assert.deepEqual(JSON.parse(report.stdout), launchPacket(products[0], asOf));
  const invalid = run("--submit", "secret-sentinel");
  assert.equal(invalid.status, 1);
  assert.equal(invalid.stdout, "");
  assert.doesNotMatch(invalid.stderr, /secret-sentinel/u);
});
