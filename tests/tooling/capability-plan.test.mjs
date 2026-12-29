import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { copyFileSync, mkdtempSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { decisions, trialPlan } from "../../scripts/capability-inventory.mjs";

const cli = fileURLToPath(new URL("../../scripts/capability-inventory.mjs", import.meta.url));
const holon = process.argv[2];

test("planning rejects an altered register, malformed trials and unknown dispositions", () => {
  assert.throws(() => decisions(Buffer.from("{}")), /upstream register/);
  const plan = (row) => trialPlan({ candidates: [row] });
  assert.throws(() => plan({ status: "not-reviewed" }), /Unknown Holon/);
  assert.throws(() => plan({ status: "trial", registry: null }), /Incomplete Holon/);
  const result = plan({ status: "blocked", requested: "unavailable", registry: null });
  assert.deepEqual(result.requested, ["unavailable"]);
  assert.deepEqual(result.trials, []);
  assert.equal(result.impact.directUnpackedBytes, 0);
});

test("CLI requires one local checkout and accepts no install or run mode", () => {
  for (const args of [["--plan"], ["--plan", ".", "."], ["--run", "."], ["--install", "."]]) {
    const result = spawnSync(process.execPath, [cli, ...args], { encoding: "utf8" });
    assert.equal(result.status, 1);
    assert.match(result.stderr, /Usage:|Unknown option/);
    assert.equal(result.stdout, "");
  }
});

test("isolated manifests preserve exact versions and trial evidence without promoting blocked rows", () => {
  const trial = {
    requested: "example",
    resolved: "@fixture/example",
    registry: { version: "2.0.1", license: "MIT", unpacked_bytes: 256, advisories: [] },
    flags: ["native-alternative"],
    lock_sha256: "a".repeat(64),
    fixture: "example.mjs",
    status: "trial",
  };
  const { trials, counts, impact } = trialPlan({
    candidates: [trial, { ...trial, status: "blocked" }, { ...trial, status: "deferred" }],
  });
  assert.deepEqual(counts, { blocked: 1, deferred: 1, trial: 1 });
  assert.equal(impact.directUnpackedBytes, 256);
  assert.equal(trials.length, 1);
  const { manifest, ...row } = trials[0];
  assert.deepEqual(row, trial);
  assert.equal(manifest.private, true);
  assert.deepEqual(manifest.dependencies, { "@fixture/example": "2.0.1" });
});

test("pinned Holon plan runs without website dependencies or filesystem output", {
  skip: holon === undefined && "Pass a local Holon repository to this test file for integration.",
}, (t) => {
  const cwd = mkdtempSync(join(tmpdir(), "capability-plan-"));
  t.after(() => rmSync(cwd, { force: true, recursive: true }));
  copyFileSync(cli, join(cwd, "inventory.mjs"));
  const run = () =>
    execFileSync(process.execPath, ["inventory.mjs", "--plan", resolve(holon)], {
      cwd,
      encoding: "utf8",
    });
  const output = run();
  assert.equal(run(), output);
  assert.deepEqual(readdirSync(cwd), ["inventory.mjs"]);
  const report = JSON.parse(output);
  assert.equal(report.mode, "plan");
  assert.equal(report.root, undefined);
  assert.equal(report.requested.length, 189);
  assert.equal(new Set(report.requested).size, 189);
  assert.deepEqual(report.counts, { blocked: 103, deferred: 74, trial: 12 });
  assert.equal(report.impact.directUnpackedBytes, 41487028);
  assert.equal(report.impact.workspaceLockDeltaBytes, 0);
  assert.equal(report.impact.installedBytes, null);
  assert.equal(report.trials.length, 12);
  assert.equal(new Set(report.trials.map((row) => row.category)).size, 12);
  for (const row of report.trials) {
    assert.deepEqual(row.manifest.dependencies, { [row.resolved]: row.registry.version });
    assert.match(row.lock_sha256, /^[a-f0-9]{64}$/u);
    assert.ok(row.registry.license && row.fixture && row.native);
    assert.equal(row.transitiveRisk, "unreviewed");
    assert.equal(row.siteBundleDelta, null);
    assert.equal(row.decision, "defer");
  }
});
