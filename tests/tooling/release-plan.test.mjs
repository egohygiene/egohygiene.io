import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { copyFileSync, mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { inventory, plan } from "../../scripts/release/prepare-release.ts";

function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), "site-release-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  for (const folder of ["apps/egohygiene.io", "packages/sample", ".egohygiene"])
    mkdirSync(join(root, folder), { recursive: true });
  copyFileSync(".egohygiene/release.json", join(root, ".egohygiene/release.json"));
  const write = (file, text) => writeFileSync(join(root, file), text);
  for (const dir of ["apps/egohygiene.io/", "packages/sample/", ""])
    write(`${dir}package.json`, JSON.stringify({ private: true, version: "0.1.0" }));
  write("CHANGELOG.md", "## [Unreleased]\n\n### Added\n- Website preview\n");
  return { root, write };
}

test("rejects a divergent workspace, candidate tag or publishable package", (t) => {
  const { root, write } = fixture(t);
  assert.equal(plan(root, "v0.1.0").files.length, 3);
  assert.throws(() => plan(root, "v0.1.1"), /differs/);
  write("package.json", '{"private":true,"version":"0.1.1"}');
  assert.throws(() => plan(root), /differs/);
  write("package.json", '{"private":false,"version":"0.1.0"}');
  assert.throws(() => plan(root), /must remain private/);
});

test("requires pending human changes and rejects already promoted candidates", (t) => {
  const { root, write } = fixture(t);
  for (const log of [
    "",
    "## [Unreleased]\n### Added\n",
    "## [Unreleased]\n- Pending\n## [Unreleased]",
    "## [Unreleased]\n- Pending\n## [0.1.0] - 2026-01-01",
  ]) {
    write("CHANGELOG.md", log);
    assert.throws(() => plan(root), /Unreleased|pending changes|already promoted/);
  }
});

test("inventory binds nested paths and bytes, including dotfiles, and rejects links", (t) => {
  const { root, write } = fixture(t);
  assert.throws(() => inventory(root), /Missing homepage/);
  write("index.html", "Home");
  assert.throws(() => inventory(root), /Missing public routes/);
  write("public-routes.json", "{}");
  const a = inventory(root);
  assert.deepEqual(a, inventory(root));
  assert(a.files.some((file) => file.path === ".egohygiene/release.json"));
  write("index.html", "HOME");
  assert.notEqual(a.sha256, inventory(root).sha256);
  symlinkSync("index.html", join(root, "alias"));
  assert.throws(() => inventory(root), /Unsupported output/);
});

test("the local publish handoff always fails closed", () => {
  assert.throws(
    () =>
      execFileSync(process.execPath, ["scripts/release/prepare-release.ts", "publish"], {
        stdio: "pipe",
      }),
    /Publication disabled/,
  );
});
