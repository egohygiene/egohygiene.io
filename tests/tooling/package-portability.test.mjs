import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { checkPortability } from "../../scripts/checks/package-portability.mts";

test("package imports and runtime globals stay portable", (t) => {
  const root = mkdtempSync(join(tmpdir(), "package-check-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  mkdirSync(join(root, "apps/site"), { recursive: true });
  writeFileSync(join(root, "apps/site/package.json"), JSON.stringify({ name: "@test/site" }));
  mkdirSync(join(root, "packages/utils/src"), { recursive: true });
  const source = join(root, "packages/utils/src/index.ts");
  for (const code of [
    'import "@test/site/routes";',
    'export * from "../../../apps/site/app";',
    'import("node:fs");',
    'import { join } from "path";',
    'import "react";',
    'import "astro:content";',
    'const payload = Buffer.from("x");',
    "export const home = process.env.HOME;",
    "export const vars = {process};",
    "globalThis.process.cwd()",
    '/// <reference types="node" />',
  ]) {
    writeFileSync(source, code);
    assert.throws(() => checkPortability(root), /forbidden package dependency/, code);
  }
  writeFileSync(source, "export const label = (process: {module:string})=>process.module;");
  writeFileSync(join(root, "packages/utils/src/index.test.ts"), 'import "node:test"');
  assert.equal(checkPortability(root), 1);
});
