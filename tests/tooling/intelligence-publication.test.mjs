import assert from "node:assert/strict";
import test from "node:test";

import {
  intelligenceHrefWithContext,
  repositoryIntelligenceHref,
} from "../../apps/egohygiene.io/src/features/intelligence/publication.ts";

const destination = "https://egohygiene.github.io/alpha/intelligence/";
const repository = (route = destination, state = "available") => ({
  publication: { state, routes: { intelligence: route, now: `${destination}now/` } },
});

test("outbound publication links preserve only unambiguous common context without changing the caller", () => {
  const context = new URLSearchParams({
    q: "a beautiful & calm internet",
    state: "open",
    evidence: "partial",
    entity: "issue:alpha/42",
    repository: "egohygiene/other",
    graph: "module-audits",
    dir_q: "other",
    lang: "ar",
    kind: "organization-node",
  });
  const before = context.toString();
  const url = new URL(repositoryIntelligenceHref(repository(), "intelligence", undefined, context));
  assert.equal(url.origin + url.pathname, destination);
  assert.deepEqual(
    [...url.searchParams],
    [
      ["q", "a beautiful & calm internet"],
      ["state", "open"],
      ["evidence", "partial"],
      ["entity", "issue:alpha/42"],
    ],
  );
  assert.equal(context.toString(), before);
});

test("invalid or duplicate context is omitted independently of valid context", () => {
  for (const value of [
    "",
    "x".repeat(513),
    "a\\b",
    "a\nb",
    "a\tb",
    "a\u0000b",
    "a\u007fb",
    "%0A",
    "%2f",
    "%25",
  ]) {
    for (const key of ["q", "state", "evidence", "entity"]) {
      const context = new URLSearchParams({ [key]: value });
      const url = new URL(
        repositoryIntelligenceHref(repository(), "intelligence", undefined, context),
      );
      assert.equal(url.searchParams.has(key), false, `${key} rejects malformed context`);
    }
  }
  const duplicated = new URLSearchParams("q=first&q=second&entity=same&entity=same&state=open");
  const url = new URL(
    repositoryIntelligenceHref(repository(), "intelligence", undefined, duplicated),
  );
  assert.deepEqual([...url.searchParams], [["state", "open"]]);
  const maximum = new URLSearchParams({ q: "x".repeat(512) });
  assert.equal(
    new URL(
      repositoryIntelligenceHref(repository(), "intelligence", undefined, maximum),
    ).searchParams.get("q")?.length,
    512,
  );
});

test("an explicit native entity wins while invalid explicit entities retain the existing rejection", () => {
  const context = new URLSearchParams("q=alpha&entity=organization-selection&entity=duplicate");
  const url = new URL(repositoryIntelligenceHref(repository(), "now", "issue:alpha/42", context));
  assert.equal(url.pathname, "/alpha/intelligence/now/");
  assert.deepEqual(
    [...url.searchParams],
    [
      ["q", "alpha"],
      ["entity", "issue:alpha/42"],
    ],
  );
  const inherited = new URLSearchParams("entity=organization-selection");
  assert.equal(
    repositoryIntelligenceHref(repository(), "intelligence", "", inherited),
    destination,
  );
  for (const entity of ["x".repeat(513), "a\\b", "a\nb", "a\u007fb", "%0A", "%2f", "%25"])
    assert.equal(repositoryIntelligenceHref(repository(), "now", entity, context), null);
});

test("the shared URL helper preserves native-compatible literal percent text but rejects residual escapes", () => {
  const context = new URLSearchParams("q=100%25+complete&entity=issue%3Aalpha%2F42&state=%250A");
  const href = intelligenceHrefWithContext(destination, undefined, context);
  assert.deepEqual(
    [...new URL(href).searchParams],
    [
      ["q", "100% complete"],
      ["entity", "issue:alpha/42"],
    ],
  );
  for (const [, value] of new URL(href).searchParams)
    assert.equal(/%[a-f0-9]{2}/i.test(value), false);
});

test("context cannot turn unadmitted or unsafe publication routes into links", () => {
  const context = new URLSearchParams("q=alpha&entity=42");
  for (const route of [
    "http://example.com/intelligence/",
    "https://user:pass@example.com/intelligence/",
    `${destination}?q=source`,
    `${destination}#source`,
    "invalid",
  ])
    assert.equal(
      repositoryIntelligenceHref(repository(route), "intelligence", undefined, context),
      null,
    );
  for (const state of ["unavailable", "incompatible"])
    assert.equal(
      repositoryIntelligenceHref(
        repository(destination, state),
        "intelligence",
        undefined,
        context,
      ),
      null,
    );
  assert.equal(repositoryIntelligenceHref(repository(), "missing", undefined, context), null);
  assert.equal(repositoryIntelligenceHref(repository()), destination);
  assert.equal(
    repositoryIntelligenceHref(repository(), "now", "42"),
    `${destination}now/?entity=42`,
  );
});
