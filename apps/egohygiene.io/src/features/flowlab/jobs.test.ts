import { describe, expect, it } from "vitest";

import { blank, fields, phase, restore, submit } from "./jobs";

const start = 1_800_000_000_000;
const brief = { ...blank(), title: "Night bus", world: "A quiet street" };
const saved = submit(brief, false, start);

describe("Flow Lab mock jobs", () => {
  it("keeps one immutable, structured snapshot with no provider fields", () => {
    const draft = { ...brief, title: " Night bus ", notes: "\nTake two " };
    const job = submit(draft, false, start);
    draft.world = "Changed after submission";
    expect(job.brief).toEqual({ ...brief, notes: "Take two" });
    expect(Object.keys(job.brief)).toEqual(fields);
    expect(Object.isFrozen(job.brief)).toBe(true);
    expect(Object.keys(job).sort()).toEqual([
      "brief",
      "id",
      "simulateFailure",
      "startedAt",
      "version",
    ]);
    expect(job.id).not.toContain(brief.title);
    expect(blank().title).toBe("");
  });

  it("requires title and world and caps every ingredient at 180 UTF-16 units", () => {
    for (const key of ["title", "world"]) {
      expect(() => submit({ ...brief, [key]: "  " }, false, start)).toThrow(TypeError);
    }
    const full = "🌙".repeat(90);
    for (const key of fields) {
      const input = { ...brief, [key]: full };
      expect(submit(input, false, start).brief[key]).toBe(full);
      const oversized = { ...input, [key]: `${full}a` };
      expect(() => submit(oversized, false, start)).toThrow(TypeError);
      expect(restore(JSON.stringify({ ...saved, brief: oversized }), start)).toBeNull();
    }
  });

  it.each([false, true])("reconnects to the same timeline with failure = %s", (failure) => {
    const job = submit(brief, failure, start);
    expect(submit(brief, failure, start)).toEqual(job);
    const raw = JSON.stringify(job);
    for (const [elapsed, expected] of [
      [0, "queued"],
      [1299, "queued"],
      [1300, "working"],
      [3599, "working"],
      [3600, failure ? "failed" : "ready"],
      [86_400_000, failure ? "failed" : "ready"],
    ] as const) {
      const restored = restore(raw, start + elapsed);
      expect(restored).toEqual(job);
      expect(restored && phase(restored, start + elapsed)).toBe(expected);
    }
    expect(restore(raw, start - 1)).toBeNull();
    expect(restore(raw, start + 86_400_001)).toBeNull();
  });

  it("rejects missing, malformed, oversized or incompatible snapshots and invalid clocks", () => {
    for (const raw of [null, "", "{", "[]", "null", " ".repeat(16_384) + JSON.stringify(saved)]) {
      expect(restore(raw, start)).toBeNull();
    }
    for (const bad of [
      { version: 2 },
      { id: "unknown" },
      { startedAt: String(start) },
      { simulateFailure: 1 },
      { provider: "unexpected" },
      { brief: null },
      { brief: { title: "Missing", world: "Incomplete" } },
      { brief: { ...brief, world: "  " } },
      { brief: { ...brief, notes: 7 } },
      { brief: { ...brief, apiKey: "private-sentinel" } },
    ]) {
      expect(restore(JSON.stringify({ ...saved, ...bad }), start)).toBeNull();
    }
    for (const invalid of [NaN, Infinity, -1, 0.1, Number.MAX_SAFE_INTEGER + 1]) {
      expect(() => submit(brief, false, invalid)).toThrow(TypeError);
      expect(restore(JSON.stringify(saved), invalid)).toBeNull();
    }
  });
});
