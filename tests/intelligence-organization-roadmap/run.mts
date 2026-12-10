import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { cp, mkdtemp, readFile, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { loadOrganizationRoadmap } from "../../scripts/intelligence-organization-roadmap.mts";

const hash = (value: Uint8Array) => createHash("sha256").update(value).digest("hex");
test("absent standalone input stays explicitly unconfigured", async () => {
  const value = await loadOrganizationRoadmap();
  assert.equal(value.state, "unavailable");
  assert.equal(value.code, "NOT_CONFIGURED");
  assert.equal(value.approval, null);
  assert.deepEqual(value.initiatives, []);
});
test("partial binding cannot activate model input", async () => {
  const value = await loadOrganizationRoadmap({
    organizationRoadmapExpectedSha256: "a".repeat(64),
  });
  assert.equal(value.state, "incompatible");
  assert.deepEqual(value.nodes, []);
});
const actual = process.env["EGOHYGIENE_TEST_ORGANIZATION_ROADMAP"];
test("genuine standalone native model preserves semantic boundaries and denies changed bindings", {
  skip: !actual,
}, async () => {
  const content = await readFile(actual!);
  const raw = JSON.parse(content.toString("utf8"));
  const options = {
    organizationRoadmapFilename: actual!,
    organizationRoadmapExpectedSha256: hash(content),
    organizationRoadmapAsOf: raw.as_of as string,
  };
  const value = await loadOrganizationRoadmap(options);
  assert.equal(value.state, "partial");
  assert.equal(value.initiatives.length, 5);
  assert.equal(value.nodes.length, 23);
  assert.equal(value.initiatives[0]?.state, "proposed");
  assert.equal(value.approval, null);
  assert(value.initiatives.every((item) => item.review === "not_recorded"));
  assert.equal(value.nodes.filter((node) => node.resolution === "matched").length, 3);
  assert(
    value.nodes
      .filter((node) => node.resolution === "matched")
      .every((node) => node.observation?.entity?.freshness === "stale"),
  );
  assert.equal(value.nodes.filter((node) => node.resolution === "missing_snapshot").length, 18);
  assert.equal(value.executionEligibility, "not_assessed");
  assert.equal(value.asOf, raw.as_of);
  assert.equal(value.ownerRevision, "5d8e8a2f47daa29e63c154f78931254f3b07692b");
  const wrongHash = await loadOrganizationRoadmap({
    ...options,
    organizationRoadmapExpectedSha256: "0".repeat(64),
  });
  assert.equal(wrongHash.state, "incompatible");
  const wrongClock = await loadOrganizationRoadmap({
    ...options,
    organizationRoadmapAsOf: "2026-12-10T05:37:37Z",
  });
  assert.equal(wrongClock.state, "incompatible");
  const narrowed = await loadOrganizationRoadmap({
    ...options,
    allowedRepositories: new Set(["egohygiene/.github"]),
  });
  assert.equal(narrowed.state, "incompatible");
  const temporary = await mkdtemp(join(tmpdir(), "organization-roadmap-test-"));
  try {
    const input = join(temporary, "model.json");
    await writeFile(input, content);
    await symlink(input, join(temporary, "linked.json"));
    const linked = await loadOrganizationRoadmap({
      ...options,
      organizationRoadmapFilename: join(temporary, "linked.json"),
    });
    assert.equal(linked.state, "incompatible");
    const changed = structuredClone(raw);
    changed.visibility = "private";
    const altered = Buffer.from(JSON.stringify(changed));
    await writeFile(input, altered);
    const privateValue = await loadOrganizationRoadmap({
      ...options,
      organizationRoadmapFilename: input,
      organizationRoadmapExpectedSha256: hash(altered),
    });
    assert.equal(privateValue.state, "incompatible");
    assert.deepEqual(privateValue.initiatives, []);
    const capsule = join(temporary, "capsule");
    await cp(
      new URL("../../contracts/organization-intelligence/roadmap/", import.meta.url),
      capsule,
      { recursive: true },
    );
    await writeFile(
      join(capsule, "owner/src/observatory/organization_roadmap.py"),
      "raise RuntimeError('tampered')\n",
    );
    const tampered = await loadOrganizationRoadmap({
      ...options,
      organizationRoadmapRoot: capsule,
    });
    assert.equal(tampered.state, "incompatible");
  } finally {
    await rm(temporary, { recursive: true, force: true });
  }
});
