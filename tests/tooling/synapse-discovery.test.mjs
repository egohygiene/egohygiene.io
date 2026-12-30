import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { z } from "zod";
import { chakraFramework, createDiscovery } from "../../packages/knowledge/src/index.ts";
import { synapseDiscoverySchema } from "../../packages/schemas/src/knowledge.ts";
import { discovery, index } from "../knowledge-review/fixture.ts";

test("versioned definitions, optional links and canonical newest-first order", async () => {
  assert.deepEqual(
    z.toJSONSchema(synapseDiscoverySchema),
    JSON.parse(await readFile("packages/schemas/schemas/synapse-discovery.schema.json", "utf8")),
  );
  assert.equal(chakraFramework.definitions.length, 7);
  assert.equal(index.list("pillar").length, 12);
  assert.deepEqual(
    discovery.newest.map((node) => node.id),
    ["window", "pause", "morning", "old-road"],
  );
  assert.deepEqual(discovery.associations("pause"), []);
  assert.equal(discovery.forChakra("root")[0], discovery.forChakra("heart")[0]);
  assert.equal(discovery.forChakra("heart")[0], discovery.forGroup("notes")[0]);
  assert.equal(discovery.forGroup("pillar-1")[0], index.getBySlug("synapse", "window"));
  assert.equal(discovery.forChakra("brow").length, 0);
  assert(Object.isFrozen(discovery.forChakra("root")));
});
test("reject invented associations, private endpoints and missing or duplicate approvals", () => {
  const association = { ids: ["root"], review: "author-reviewed", receipt: "synthetic" };
  const entry = { synapse: "window", publishedOn: "2026-05-14", association };
  const make = (...entries) =>
    createDiscovery(index, { schemaVersion: "egohygiene.synapse-discovery/v1", entries });
  for (const synapse of ["unknown", "private", "draft", "listening"])
    assert.throws(() => make({ ...entry, synapse }));
  for (const ids of [[], ["invented"], ["root", "root"]])
    assert.throws(() => make({ ...entry, association: { ...association, ids } }));
  assert.throws(() => make({ ...entry, association: { ...association, review: "draft" } }));
  assert.throws(() => make({ ...entry, association: { ...association, receipt: "" } }));
  assert.throws(() => make(entry, entry));
  assert.throws(() => make({ ...entry, publishedOn: "2026-02-30" }));
  assert.equal(make().newest.length, 4);
});
