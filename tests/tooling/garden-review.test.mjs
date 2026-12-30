import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempDisposableSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { catalog } from "../../experiments/garden/catalog.mts";
import { samples } from "../../experiments/garden/samples.mts";
import { gardenFiles } from "../../scripts/review-garden.mts";

test("only selected public metadata reaches deterministic static artifacts", () => {
  const input = samples();
  const files = gardenFiles(input);
  assert.deepEqual(gardenFiles([...input].reverse()), files);
  const data = JSON.parse(files["catalog.json"]);
  assert.equal(data.status, "ready");
  assert.equal(data.members.length, 2);
  for (const member of data.members) {
    assert.equal(member.notes.length, 2);
    for (const note of member.notes) {
      assert.ok(files["index.html"].includes(`href="${note.canonical_url}"`));
      assert.equal(note.reference.garden, member.garden);
      assert.equal(note.sources[0].garden, member.garden);
      assert.match(note.reference.revision, /^sha256:[a-f0-9]{64}$/);
    }
  }
  assert.doesNotMatch(
    Object.values(files).join(""),
    /Synthetic source text|machine-local|private-federation|remote-write/,
  );
});

test("zero selection, unavailable, stale and incompatible members have distinct states", () => {
  assert.equal(catalog([]).status, "empty");
  assert.equal(catalog([null]).status, "unavailable");
  const [a, b] = samples();
  a.descriptor.revision = `sha256:${"f".repeat(64)}`;
  b.descriptor.schema = "mindgarden.federation-descriptor/v2";
  assert.equal(catalog([a]).status, "stale");
  assert.equal(catalog([b]).status, "incompatible");
  assert.deepEqual(gardenFiles([a, b]), gardenFiles([b, a]));
  assert.throws(() => catalog(Array(17).fill(a)), /limit/);
});

test("duplicate identity or canonical home quarantines every conflicting member", () => {
  const [a, b] = samples();
  assert.equal(catalog([a, a, b]).members[0].garden, b.descriptor.garden);
  assert.equal(catalog([a, a, b]).members.length, 1);
  b.descriptor.base_uri = a.descriptor.base_uri;
  assert.deepEqual(catalog([a, b]).members, []);
});

test("unreviewed and private material never contributes copy, identities, links or counts", () => {
  for (const tamper of [
    (a) => {
      a.descriptor.scope.visibility = "private";
    },
    (a) => {
      a.descriptor.scope.publication = "never-exportable";
    },
    (a) => {
      a.descriptor.review_state = "pending";
    },
    (a) => {
      a.descriptor.base_uri = "https://example.test/?name=hidden-canary";
    },
    (a) => {
      a.index.records[0].canonical_url = "javascript:hidden-canary()";
    },
    (a) => {
      a.index.records[0].title = "<script>hidden-canary</script>";
    },
    (a) => {
      a.index.records[0].scope.visibility = "internal";
    },
    (a) => {
      a.index.records[0].review_state = "pending";
    },
    (a) => {
      a.index.records.push(a.index.records[0]);
    },
    (a) => {
      a.graph.edges[0].source.id = "hidden-canary";
    },
    (a) => {
      a.descriptor.artifacts[0].size_bytes += 1;
    },
    (a) => {
      a.agent += "hidden-canary";
    },
    (a) => {
      a.archive = { title: "hidden-canary", count: 19867 };
    },
  ]) {
    const [a, b] = samples();
    tamper(a);
    const files = gardenFiles([a, b]);
    const output = JSON.parse(files["catalog.json"]);
    assert.equal(output.status, "partial");
    assert.deepEqual(output.members, catalog([b]).members);
    assert.doesNotMatch(
      Object.values(files).join(""),
      /field-notes|tide-pools|coastal walk|hidden-canary|19867/,
    );
  }
});

test("the rehearsal writes a fresh garden directory only and refuses replacement", () => {
  const temp = mkdtempDisposableSync(join(tmpdir(), "review-garden-"));
  try {
    const output = join(temp.path, "preview");
    const build = () =>
      execFileSync(process.execPath, ["scripts/review-garden.mts", "build", "empty", output], {
        stdio: "pipe",
      });
    build();
    const html = readFileSync(join(output, "garden", "index.html"), "utf8");
    assert.match(html, /There are no reviewed notes yet/);
    assert.doesNotMatch(html, /example\.test|<article|<search/);
    assert.throws(build);
    assert.equal(readFileSync(join(output, "garden", "index.html"), "utf8"), html);
  } finally {
    temp.remove();
  }
});
