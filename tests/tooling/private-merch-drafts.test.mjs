import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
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
