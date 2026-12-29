import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { decisions } from "../../scripts/capability-inventory.mjs";
import { projectRoot } from "../../scripts/workspace-profile.mjs";

const read = (name) => readFileSync(new URL(`../../${name}`, import.meta.url), "utf8");
const original = read("pnpm-lock.yaml");
const manifest = JSON.parse(read("package.json"));
const selected = new Set(["apps/egohygiene.io", "packages/schemas"]);
const keep = ["zod", "typescript", "@types/react", "vite"];

test("profile projection removes unrelated importers without changing resolutions or integrity", () => {
  const { lock, manifest: root } = projectRoot(manifest, original, keep, selected);
  const [importers, graph] = lock.split("\npackages:\n");
  assert.ok(graph);
  assert.equal(graph, original.split("\npackages:\n")[1]);
  assert.match(importers, /apps\/egohygiene\.io:/u);
  assert.match(importers, /packages\/schemas:/u);
  assert.doesNotMatch(importers, /apps\/playground|apps\/docs|@deck.gl|storybook/u);
  assert.deepEqual(
    Object.keys({ ...root.dependencies, ...root.devDependencies }).sort(),
    keep.toSorted(),
  );
  assert.equal(root.packageManager, manifest.packageManager);
  assert.equal(root.devDependencies.vite, manifest.devDependencies.vite);
  assert.ok(manifest.dependencies["@deck.gl/core"]);
});

test("unreviewed graph formats, missing pins and missing workspace importers stop staging", () => {
  assert.throws(
    () => projectRoot(manifest, original.replace("9.0", "10.0"), keep, selected),
    /format/,
  );
  assert.throws(() => projectRoot(manifest, original, [...keep, "absent"], selected), /missing/);
  assert.throws(() => projectRoot(manifest, original, keep, new Set(["apps/missing"])), /importer/);
  assert.throws(() => decisions(Buffer.from("{}")), /upstream register/);
});
