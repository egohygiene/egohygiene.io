import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";
import test from "node:test";
import { openPrivateDrafts } from "../../scripts/private-merch-drafts.mts";

test("private drafts survive restart, isolate owners, and recheck access on every call", async (t) => {
  const dir = await mkdtemp(join(tmpdir(), "studio-private-"));
  const file = join(dir, "drafts.sqlite");
  let db = openPrivateDrafts(file);
  t.after(async () => {
    db.close();
    await rm(dir, { recursive: true, force: true });
  });
  const owner = { subject: "demo-a", role: "owner", expiresAtMs: Date.now() + 60000 };
  let principal = owner;
  const resolve = async () => principal;
  const input = { title: " Synthetic ", description: "Private fixture", productType: "Print" };
  const created = await db.connect(resolve).save(input);
  assert.equal(created.title, "Synthetic");
  db.close();
  db = openPrivateDrafts(file);
  const store = db.connect(resolve);
  assert.deepEqual(await store.list(), [created]);
  principal = { ...owner, subject: "demo-b" };
  assert.deepEqual(await store.list(), []);
  await assert.rejects(store.save(input, created.id), /unavailable/);
  await assert.rejects(store.remove(created.id), /unavailable/);
  for (const denied of [null, { ...owner, role: "visitor" }, { ...owner, expiresAtMs: 1 }]) {
    principal = denied;
    for (const operation of [
      () => store.list(),
      () => store.save(input),
      () => store.save(input, created.id),
      () => store.remove(created.id),
    ])
      await assert.rejects(operation(), /Owner access/);
  }
  principal = owner;
  await assert.rejects(store.save({ ...input, title: " " }), /Title/);
  assert.deepEqual(await store.list(), [created]);
  const edited = await store.save({ ...input, title: "Changed" }, created.id);
  assert.equal(edited.id, created.id);
  assert.deepEqual(await db.connect(resolve).list(), [edited]);
  await store.remove(created.id);
  assert.deepEqual(await store.list(), []);
});

test("upgrades a legacy database once, validates new options and rejects corrupt stored options", async (t) => {
  const dir = await mkdtemp(join(tmpdir(), "studio-upgrade-"));
  const file = join(dir, "legacy.sqlite");
  const legacy = new DatabaseSync(file);
  legacy.exec(`CREATE TABLE drafts_v1 (
    owner TEXT NOT NULL, id TEXT PRIMARY KEY, title TEXT NOT NULL,
    description TEXT NOT NULL, productType TEXT NOT NULL
  ) STRICT;
  INSERT INTO drafts_v1 VALUES ('owner-a', 'old', 'Sample', 'Demo garment', 'Tee')`);
  legacy.close();
  let db = openPrivateDrafts(file);
  t.after(async () => {
    db.close();
    await rm(dir, { recursive: true, force: true });
  });
  const resolve = async () => ({
    subject: "owner-a",
    role: "owner",
    expiresAtMs: Date.now() + 60000,
  });
  const input = { title: "Sample", description: "Demo garment", productType: "Tee" };
  const store = db.connect(resolve);
  assert.deepEqual(await store.list(), [{ ...input, id: "old" }]);
  const variant = { id: "ad883dd4-d1da-4a66-996b-d782d5e7afbf", color: "Slate", size: "L" };
  const enriched = { ...input, artworkRef: "sample-v2", variants: [variant] };
  const saved = await store.save(enriched, "old");
  const other = await store.save(enriched);
  await assert.rejects(store.save({ ...input, artworkRef: "/private" }, "old"), /artwork key/);
  await assert.rejects(store.save({ ...input, variants: [variant, variant] }, "old"), /unique ID/);
  await assert.rejects(store.save({ ...input, owner: "owner-b" }, "old"));
  db.close();
  db = openPrivateDrafts(file);
  assert.deepEqual(await db.connect(resolve).list(), [saved, other]);
  const corrupt = new DatabaseSync(file);
  corrupt.prepare("UPDATE drafts_v1 SET options=? WHERE id=?").run('{"title":"replace me"}', "old");
  corrupt.close();
  await assert.rejects(db.connect(resolve).list(), /title/);
});
