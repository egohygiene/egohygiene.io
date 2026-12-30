import assert from "node:assert/strict";
import test from "node:test";
import {
  allowed,
  decide,
  necessaryOnly,
  restore,
  selectPolicy,
  storageKey,
} from "../../experiments/consent/policy.ts";

const policy = selectPolicy(1, 1, "demo");
function session() {
  const values = new Map();
  const storage = () => ({
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
    removeItem: (key) => values.delete(key),
  });
  return { storage };
}

test("only explicit grants for a recognized profile enable a purpose", () => {
  const unknown = selectPolicy(1, 1);
  const tab = session();
  assert.deepEqual(restore(policy, tab).choices, necessaryOnly);
  assert.equal(allowed(unknown).advertising, false);
  assert.equal(decide(unknown, allowed(policy), tab).status, "blocked");
  assert.equal(restore(unknown, tab).status, "initial");
  for (const bad of [0, -1, 1.2, Infinity, "1", null]) {
    assert.throws(() => selectPolicy(bad, 1));
    assert.throws(() => selectPolicy(1, bad));
  }
});

test("corrupt or incompatible records are retired without partial grants", () => {
  const tab = session();
  const record = (choices) => JSON.stringify({ policy, choices });
  for (const invalid of [
    "*",
    "null",
    record({ analytics: true }),
    record({ ...necessaryOnly, analytics: "true" }),
    record({ ...necessaryOnly, extra: true }),
    record(null),
  ]) {
    tab.storage().setItem(storageKey, invalid);
    assert.deepEqual(restore(policy, tab), { choices: necessaryOnly, status: "review" });
    assert.equal(tab.storage().getItem(storageKey), null);
  }
});

test("write errors and service errors stop a grant, including when withdrawing", () => {
  const tab = session();
  const all = allowed(policy);
  const offline = () => {
    throw new Error("unavailable");
  };
  const denied = { ...tab, evidence: { record: offline, verify: offline } };
  const grant = decide(policy, all, tab);
  assert.deepEqual(restore(policy, tab), grant);
  assert.deepEqual(restore(policy, denied).choices, necessaryOnly);
  assert.deepEqual(decide(policy, necessaryOnly, denied).choices, necessaryOnly);
  assert.equal(restore(policy, tab).status, "initial");
  assert.deepEqual(
    decide(policy, all, { storage: () => ({ ...tab.storage(), setItem: offline }) }).choices,
    necessaryOnly,
  );
});

test("a service adapter may require confirmation and sees a versioned decision only", () => {
  const events = [];
  const service = {
    ...session(),
    evidence: {
      record: (event) => {
        events.push(event);
        return true;
      },
      verify: (saved) => JSON.stringify(saved) === JSON.stringify(events.at(-1)),
    },
  };
  const choices = { ...necessaryOnly, analytics: true };
  decide(policy, choices, service);
  assert.deepEqual(restore(policy, service).choices, choices);
  decide(policy, necessaryOnly, service);
  assert.deepEqual(events, [
    { policy, choices },
    { policy, choices: necessaryOnly },
  ]);
});
