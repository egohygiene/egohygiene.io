import assert from "node:assert/strict";
import { test } from "node:test";
import { renderReview } from "../../scripts/review-knowledge.mjs";

test("static detail routes use only reviewed nodes and resolve every internal link", async () => {
  const files = await renderReview();
  const term = files.get("glossary/listening/index.html");
  assert.match(term, /Giving a sound/);
  assert.match(term, /<title>Listening · Knowledge review<\/title>/u);
  assert.equal(term.match(/href="\/synapses\/window"/gu)?.length, 1);
  assert.match(term, /href="\/glossary\/stillness"/);
  assert.match(files.get("pillars/pillar-1/index.html"), /href="\/synapses\/window"/);
  assert.match(files.get("synapses/window/index.html"), /href="\/pillars\/pillar-1"/);
  for (const [file, body] of files) {
    if (!file.endsWith(".html")) continue;
    assert.match(body, /noindex,nofollow/);
    assert.match(body, /<title>[^<]+ · Knowledge review<\/title>/u);
    const script = '<script defer="" src="/term-audio.js"></script>';
    if (body.includes("<audio")) assert(body.includes(script));
    assert.doesNotMatch(
      body.includes("<audio") ? body.replace(script, "") : body,
      /Hidden example|Draft example|<script|<iframe/,
    );
    for (const [, target] of body.matchAll(/href="\/([^"]+)"/gu)) {
      if (target === "review.css") continue;
      assert(
        files.has(target) || files.has(target + "/index.html"),
        file + " has a dead link to " + target,
      );
    }
  }
});
