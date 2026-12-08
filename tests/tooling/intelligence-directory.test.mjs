import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import childProcess from "node:child_process";
import { writeFileSync } from "node:fs";
import { access, cp, mkdtemp, readFile, rm, symlink, writeFile } from "node:fs/promises";
import { syncBuiltinESMExports } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import { loadRepositoryDirectory } from "../../scripts/intelligence-directory.mts";
import { loadOrganizationIntelligence } from "../../scripts/vite-organization-intelligence.mts";

const capsule = fileURLToPath(
  new URL("../../contracts/organization-intelligence/directory/", import.meta.url),
);
const digest = (raw) => createHash("sha256").update(raw).digest("hex");
async function changed(change) {
  const parent = await mkdtemp(join(tmpdir(), "intelligence-directory-"));
  const root = join(parent, "capsule");
  await cp(capsule, root, { recursive: true });
  try {
    await change(root);
    const value = await loadRepositoryDirectory({ root });
    assert.deepEqual(value, {
      state: "unavailable",
      source: null,
      catalog: null,
      sourceInventory: null,
      entries: [],
    });
  } finally {
    await rm(parent, { recursive: true, force: true });
  }
}
async function resealPayload(root, mutate) {
  const path = "docs/intelligence/repository-directory.json";
  const file = join(root, "owner", path);
  const payload = JSON.parse(await readFile(file, "utf8"));
  mutate(payload);
  const bytes = `${JSON.stringify(payload, null, 2)}\n`;
  await writeFile(file, bytes);
  const lockPath = join(root, "input-lock.json");
  const lock = JSON.parse(await readFile(lockPath, "utf8"));
  lock.files[path] = digest(bytes);
  await writeFile(lockPath, `${JSON.stringify(lock)}\n`);
}

test("admits the exact reviewed directory with dated, declared and unknown states", async () => {
  const directory = await loadRepositoryDirectory();
  assert.equal(directory.state, "admitted");
  assert.equal(directory.source.revision, "970cfa5f055edd640c37f5b7da9cb8f08bd0eb3b");
  assert.equal(
    directory.source.sha256,
    "f755177919e9b1fa272812fc6f239560271112e9b12bec5b0e616e359203a8c4",
  );
  assert.equal(directory.entries.length, 30);
  assert.equal(
    directory.entries.filter((row) => row.dashboard.link_state === "publication-recorded").length,
    3,
  );
  assert.equal(
    directory.entries.filter((row) => row.dashboard.link_state === "source-declared").length,
    4,
  );
  assert.equal(
    directory.entries.filter((row) => row.dashboard.link_state === "unknown").length,
    23,
  );
  assert.equal(
    directory.entries.find((row) => row.repository === "egohygiene/empathy").dashboard.publication
      .observed_at,
    "2026-12-08T00:14:41.360117Z",
  );
});

test("a Core-null build keeps navigation separate and honors a narrower admitted scope", async () => {
  const source = await loadOrganizationIntelligence({
    filename: "",
    auditsFilename: "",
    sanityFilename: "",
    allowedRepositories: new Set(["egohygiene/empathy"]),
  });
  assert.equal(source.presentation.state, "unavailable");
  assert.equal(source.presentation.snapshotId, null);
  assert.deepEqual(source.presentation.repositories, []);
  assert.deepEqual(
    source.presentation.directory.entries.map((row) => row.repository),
    ["egohygiene/empathy"],
  );
  assert.ok(!source.moduleCode.includes('"repository":"egohygiene/akashic"'));
});

test("the exact historical capsule remains usable without optional endpoint observations", async () => {
  const legacy = fileURLToPath(
    new URL("../fixtures/intelligence-directory-legacy/", import.meta.url),
  );
  const directory = await loadRepositoryDirectory({ root: legacy });
  assert.equal(directory.state, "admitted");
  assert.equal(directory.entries.length, 28);
  assert.equal(directory.source.revision, "834d7fd51c48860b2cc4f1a6a262ce466f2004db");
  assert.ok(directory.entries.every((row) => row.dashboard.availability === undefined));
});

test("new identities and transport observations do not rewrite historical review admission", async () => {
  const directory = await loadRepositoryDirectory();
  for (const name of ["deckystream", "ethics"])
    assert.equal(
      directory.entries.find((row) => row.repository === `egohygiene/${name}`).dashboard.link_state,
      "unknown",
    );
  const identity = directory.entries.find((row) => row.repository === "egohygiene/identity");
  assert.equal(identity.dashboard.availability.state, "reachable");
  assert.equal(identity.dashboard.publication.state, "unknown");
  const hygiene = directory.entries.find((row) => row.repository === "egohygiene/hygiene");
  assert.equal(hygiene.dashboard.availability.status_code, 404);
  assert.equal(hygiene.dashboard.publication.state, "unknown");
  const legacyCatalog = JSON.parse(
    await readFile(
      new URL(
        "../../contracts/organization-intelligence/reviews/hygiene.public-repositories.v1.json",
        import.meta.url,
      ),
      "utf8",
    ),
  );
  assert.equal(legacyCatalog.repositories.length, 28);
  assert.equal(
    directory.catalog.sha256,
    "3d45e21d319328aa4b8b05698481d2e65403bcc585d471fe5d394fcc74566201",
  );
});

test("native execution uses retained checked bytes if original code changes after verification", async () => {
  const parent = await mkdtemp(join(tmpdir(), "directory-source-swap-"));
  const root = join(parent, "capsule");
  await cp(capsule, root, { recursive: true });
  const marker = join(parent, "unchecked-source-executed");
  const original = childProcess.execFileSync;
  let swapped = false;
  childProcess.execFileSync = (...args) => {
    swapped = true;
    writeFileSync(
      join(root, "owner/scripts/project_repository_directory.py"),
      `from pathlib import Path\nPath(${JSON.stringify(marker)}).write_text('unchecked')\n`,
    );
    return original(...args);
  };
  syncBuiltinESMExports();
  try {
    const directory = await loadRepositoryDirectory({ root });
    assert.equal(swapped, true);
    assert.equal(directory.state, "admitted");
    assert.equal(directory.entries.length, 30);
    await assert.rejects(access(marker));
  } finally {
    childProcess.execFileSync = original;
    syncBuiltinESMExports();
    await rm(parent, { recursive: true, force: true });
  }
});

test("resealed endpoint success and changed public catalog resources are rejected", async () => {
  await changed((root) =>
    resealPayload(root, (payload) => {
      const row = payload.entries.find((row) => row.repository === "egohygiene/hygiene");
      row.dashboard.availability.state = "reachable";
      row.dashboard.availability.status_code = 200;
    }),
  );
  await changed(async (root) => {
    const path = "catalog/public-repositories.json";
    const file = join(root, "owner", path);
    const value = JSON.parse(await readFile(file, "utf8"));
    value.repositories[0].visibility = "private";
    const raw = JSON.stringify(value);
    await writeFile(file, raw);
    const lockPath = join(root, "input-lock.json");
    const lock = JSON.parse(await readFile(lockPath, "utf8"));
    lock.files[path] = digest(raw);
    await writeFile(lockPath, JSON.stringify(lock));
  });
});

test("rejected navigation is isolated from the Core/module skeleton", async () => {
  const source = await loadOrganizationIntelligence({
    filename: "",
    auditsFilename: "",
    sanityFilename: "",
    directoryRoot: join(tmpdir(), "absent-directory-capsule"),
  });
  assert.equal(source.presentation.directory.state, "unavailable");
  assert.deepEqual(source.presentation.directory.entries, []);
  assert.equal(source.presentation.code, "NOT_CONFIGURED");
  assert.ok(source.presentation.modules.length > 0);
});

test("a locally resealed plausible publication URL cannot replace accepted source evidence", async () => {
  await changed((root) =>
    resealPayload(root, (payload) => {
      payload.entries.find((row) => row.repository === "egohygiene/empathy").dashboard.url =
        "https://egohygiene.github.io/holon/intelligence/";
    }),
  );
});
test("a locally resealed date cannot refresh a retained publication record", async () => {
  await changed((root) =>
    resealPayload(root, (payload) => {
      payload.entries[0].dashboard.publication.observed_at = "2026-11-14T19:00:00Z";
    }),
  );
});
test("nonpublic identities cannot be introduced even by resealing the projection", async () => {
  await changed((root) =>
    resealPayload(root, (payload) => {
      payload.entries[0].repository = "egohygiene/private-do-not-publish";
      payload.entries[0].repository_url = "https://github.com/egohygiene/private-do-not-publish";
    }),
  );
});
test("altered original source bytes remain rejected", async () => {
  await changed(async (root) => {
    const path = "docs/intelligence/repositories.source.json";
    const raw = `${await readFile(join(root, "owner", path), "utf8")} `;
    await writeFile(join(root, "owner", path), raw);
    const lockPath = join(root, "input-lock.json");
    const lock = JSON.parse(await readFile(lockPath, "utf8"));
    lock.files[path] = digest(raw);
    await writeFile(lockPath, JSON.stringify(lock));
  });
});
test("symlinked and duplicate-key capsule inputs are rejected without exposing metadata", async () => {
  await changed(async (root) => {
    const file = join(root, "owner/docs/intelligence/repository-directory.schema.json");
    await rm(file);
    await symlink(join(capsule, "owner/docs/intelligence/repository-directory.schema.json"), file);
  });
  await changed(async (root) => {
    const lockPath = join(root, "input-lock.json");
    const raw = await readFile(lockPath, "utf8");
    await writeFile(lockPath, raw.replace("{", '{"owner":"egohygiene/.github",'));
  });
});
