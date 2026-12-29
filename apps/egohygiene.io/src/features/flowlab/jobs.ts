export const fields = [
  "title",
  "world",
  "feel",
  "context",
  "rhythm",
  "sounds",
  "vocal",
  "mood",
  "texture",
  "impossible",
  "notes",
] as const;

export type Brief = Record<(typeof fields)[number], string>;
export type Phase = "queued" | "working" | "failed" | "ready";
export type Job = Readonly<{
  version: 1;
  id: string;
  startedAt: number;
  simulateFailure: boolean;
  brief: Readonly<Brief>;
}>;

export function blank(): Brief {
  return Object.fromEntries(fields.map((field) => [field, ""])) as Brief;
}

function matches(value: unknown, keys: readonly string[]): value is Record<string, unknown> {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value) &&
    Object.keys(value).length === keys.length &&
    keys.every((key) => Object.hasOwn(value, key))
  );
}

function clock(value: unknown): value is number {
  return typeof value === "number" && Number.isSafeInteger(value) && value >= 0;
}

function snapshot(input: unknown, simulateFailure: unknown, startedAt: unknown): Job | null {
  if (!matches(input, fields) || typeof simulateFailure !== "boolean" || !clock(startedAt))
    return null;
  const brief = blank();
  for (const field of fields) {
    const value = input[field];
    if (typeof value !== "string" || value.length > 180) return null;
    brief[field] = value.trim();
  }
  if (!brief.title || !brief.world) return null;
  return Object.freeze({
    version: 1,
    // One local job at a time. The ID carries no creative text or authority.
    id: `flow-${startedAt.toString(36)}`,
    startedAt,
    simulateFailure,
    brief: Object.freeze(brief),
  });
}

// The adapter consumes structured intent. Any future provider-specific
// compilation and credentials belong to the service behind this boundary.
export interface JobService {
  submit(brief: Brief, simulateFailure: boolean, now: number): Job;
  phase(job: Job, now: number): Phase;
}

const mock: JobService = {
  submit(brief, simulateFailure, now) {
    const job = snapshot(brief, simulateFailure, now);
    if (!job) throw new TypeError("Invalid Flow Lab submission.");
    return job;
  },
  phase(job, now) {
    if (!clock(now)) throw new TypeError("Invalid Flow Lab clock.");
    const elapsed = now - job.startedAt;
    if (elapsed < 1300) return "queued";
    if (elapsed < 3600) return "working";
    return job.simulateFailure ? "failed" : "ready";
  },
};

export const { submit, phase } = mock;

export function restore(raw: string | null, now: number): Job | null {
  // Even fully escaped JSON for eleven 180-unit strings fits in this bound.
  if (!raw || raw.length > 16_384 || !clock(now)) return null;
  try {
    const data: unknown = JSON.parse(raw);
    if (!matches(data, ["version", "id", "startedAt", "simulateFailure", "brief"])) return null;
    const { version, id, startedAt, simulateFailure, brief } = data;
    if (version !== 1 || !clock(startedAt) || startedAt > now || now - startedAt > 86_400_000)
      return null;
    const job = snapshot(brief, simulateFailure, startedAt);
    return job?.id === id ? job : null;
  } catch {
    return null;
  }
}
