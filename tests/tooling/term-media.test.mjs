import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { z } from "zod";
import { createTermMedia } from "../../packages/knowledge/src/index.ts";
import { termMediaSchema } from "../../packages/schemas/src/knowledge.ts";
import { renderReview } from "../../scripts/review-knowledge.mjs";
import { index, sampleMedia } from "../knowledge-review/fixture.ts";

test("media projection gates playback on verified assets and strips receipts", async () => {
  assert.deepEqual(
    z.toJSONSchema(termMediaSchema),
    JSON.parse(await readFile("packages/schemas/schemas/term-media.schema.json", "utf8")),
  );
  const media = createTermMedia(
    index,
    sampleMedia,
    new Set(["/audio/breeze.wav", "/audio/breeze.vtt"]),
  );
  assert.equal(media.forTerm("space").length, 0);
  assert.equal(media.forTerm("stillness").length, 1);
  const [first, second] = media.forTerm("listening");
  assert.equal(first.preview, "/audio/breeze.wav");
  assert.equal(second.preview, undefined);
  assert.equal(second.synapses[0], index.getById("window"));
  assert.equal(first.terms[1], index.getById("stillness"));
  assert(Object.isFrozen(first.terms));
  const files = await renderReview();
  for (const [name, body] of files) {
    if (name.endsWith(".wav")) {
      assert.equal(Buffer.from(body.slice(0, 4)).toString(), "RIFF");
      continue;
    }
    if (!name.endsWith(".html")) continue;
    assert.doesNotMatch(body, /fixture-wind|example-creator|example-review|autoplay/u);
    for (const [, file] of body.matchAll(/<track[^>]*data-file="\/([^"]+)"/gu))
      assert(files.has(file));
  }
});
test("reject private endpoints, replayed receipts, duplicates, unsafe URLs and missing approval", () => {
  for (const patch of [
    { terms: ["private"] },
    { terms: [] },
    { terms: ["window"] },
    { synapses: ["draft"] },
    { synapses: ["unknown"] },
    { terms: ["listening", "listening"] },
    { creator: " " },
    { canonicalUrl: "//vendor.test/track" },
    { preview: "https://vendor.test/music.mp3" },
    { preview: "/audio/dusk.wav" },
    { canonicalUrl: "/recordings/dusk" },
    { preview: "/audio/../notes.wav" },
    { privateNotes: "do not export" },
    { rights: undefined },
    ...[
      { status: "pending" },
      { credit: "" },
      { permission: "link" },
      { source: "" },
      { creatorReceipt: "example-review" },
      { independentReceipt: "" },
    ].map((change) => ({ rights: { ...sampleMedia.recordings[0].rights, ...change } })),
  ]) {
    const invalid = { ...sampleMedia, recordings: [{ ...sampleMedia.recordings[0], ...patch }] };
    assert.throws(() => createTermMedia(index, invalid, new Set()));
  }
  assert.throws(() =>
    createTermMedia(
      index,
      { ...sampleMedia, recordings: [...sampleMedia.recordings, ...sampleMedia.recordings] },
      new Set(),
    ),
  );
});
