import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import {
  copyFileSync,
  mkdirSync,
  mkdtempDisposableSync,
  readFileSync,
  realpathSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";

import { auditPackages, reviewPackages } from "../../scripts/review-packages.mjs";

test("every package has a private disposition and exactly one enters the rehearsal", () => {
  const rows = auditPackages();
  assert.equal(rows.length, 12);
  assert.deepEqual(
    rows.filter((row) => row.disposition === "private-trial").map((row) => row.name),
    ["@egohygiene/design-tokens"],
  );
  assert.equal(rows.filter((row) => row.disposition === "internal").length, 5);
  assert.equal(rows.filter((row) => row.disposition === "defer").length, 6);
});

test("unexpected packages, public manifests, new dependencies and accidental exports stop review", () => {
  using temp = mkdtempDisposableSync(join(realpathSync(tmpdir()), "package-inventory-"));
  for (const { name } of auditPackages()) {
    const folder = name.split("/")[1];
    mkdirSync(join(temp.path, folder));
    copyFileSync(join("packages", folder, "package.json"), join(temp.path, folder, "package.json"));
  }
  const target = join(temp.path, "design-tokens/package.json");
  const originalText = readFileSync(target, "utf8");
  const original = JSON.parse(originalText);
  for (const change of [
    { private: false },
    { name: "@other/design-tokens" },
    { exports: { ...original.exports, "./private": "./src/private.ts" } },
    { peerDependencies: { react: "*" } },
    { dependencies: { "@egohygiene/ui": "workspace:*" } },
  ]) {
    writeFileSync(target, JSON.stringify({ ...original, ...change }));
    assert.throws(() => auditPackages(temp.path), assert.AssertionError);
  }
  writeFileSync(target, originalText);
  assert.deepEqual(auditPackages(temp.path), auditPackages());
  mkdirSync(join(temp.path, "unreviewed"));
  assert.throws(() => auditPackages(temp.path), /Review the package inventory/);
});

test("the dry run has no publish or arbitrary destination option", () => {
  for (const option of ["--publish", "--outDir=."]) {
    const result = spawnSync(process.execPath, ["scripts/review-packages.mjs", option], {
      encoding: "utf8",
    });
    assert.equal(result.status, 1);
    assert.match(result.stderr, /Unknown option/u);
  }
});

test("a real private tarball installs and builds in a clean external React consumer", async () => {
  const read = () =>
    [
      "package.json",
      "pnpm-lock.yaml",
      "packages/design-tokens/src/generated.ts",
      "packages/design-tokens/src/generated.css",
    ].map((file) => readFileSync(file));
  const before = read();
  const packages = auditPackages();
  const result = await reviewPackages();
  assert.deepEqual(read(), before);
  assert.deepEqual(auditPackages(), packages);
  assert.equal(result.tarball.name, "@egohygiene/design-tokens");
  assert.match(result.tarball.version, /-review\.0$/u);
  assert.match(result.tarball.sha256, /^[0-9a-f]{64}$/u);
  assert.equal(result.tarball.files.length, 7);
  assert.deepEqual(Object.keys(result.installed).sort(), [
    "@egohygiene/design-tokens",
    "@types/react",
    "@types/react-dom",
    "csstype",
    "react",
    "react-dom",
    "scheduler",
  ]);
  assert.equal(result.installed[result.tarball.name], result.tarball.version);
  assert.equal(result.installed.react, result.toolchain.react);
  assert.equal(result.cssProperties, 49);
  assert.equal(result.chromium, null);
});
