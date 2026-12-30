export const optional = ["analytics", "advertising", "personalization"] as const;
export type Purpose = (typeof optional)[number];
export type Choices = Readonly<Record<Purpose, boolean>>;
export const necessaryOnly: Choices = Object.freeze({
  analytics: false,
  advertising: false,
  personalization: false,
});

export type Policy = Readonly<{
  version: number;
  configuration: number;
  profile: "standard" | "restricted";
}>;

export function selectPolicy(version: number, configuration: number, region?: string): Policy {
  if (![version, configuration].every((value) => Number.isSafeInteger(value) && value > 0)) {
    throw new Error("Positive policy and configuration versions required");
  }
  // Synthetic regions only. An unknown region cannot unlock advertising.
  return { version, configuration, profile: region === "demo" ? "standard" : "restricted" };
}

export function allowed(policy: Policy): Choices {
  return { analytics: true, advertising: policy.profile === "standard", personalization: true };
}

function valid(policy: Policy, choices: unknown): choices is Choices {
  if (!choices || typeof choices !== "object") return false;
  const values = choices as Record<string, unknown>;
  const permitted = allowed(policy);
  return (
    Object.keys(values).length === optional.length &&
    optional.every(
      (key) =>
        Object.hasOwn(values, key) &&
        typeof values[key] === "boolean" &&
        (!values[key] || permitted[key]),
    )
  );
}

export const storageKey = "eh.consent.demo";
export type Decision = Readonly<{ policy: Policy; choices: Choices }>;
export type Evidence = {
  verify: (decision: Decision) => boolean;
  record: (decision: Decision) => boolean;
};
type Dependencies = {
  storage: () => Pick<Storage, "getItem" | "setItem" | "removeItem">;
  evidence?: Evidence | undefined;
};
type Result = {
  choices: Choices;
  status: "initial" | "review" | "saved" | "withdrawn" | "blocked";
};

function denied(status: Result["status"]): Result {
  return { choices: necessaryOnly, status };
}

function decode(policy: Policy, raw: string): Decision | null {
  try {
    const parsed = JSON.parse(raw);
    const previous = parsed?.policy;
    if (
      previous?.version === policy.version &&
      previous.configuration === policy.configuration &&
      previous.profile === policy.profile &&
      valid(policy, parsed.choices)
    ) {
      return { policy, choices: parsed.choices };
    }
  } catch {
    // Discard malformed records just like obsolete versions.
  }
  return null;
}

export function restore(policy: Policy, { storage, evidence }: Dependencies): Result {
  try {
    const slot = storage();
    const raw = slot.getItem(storageKey);
    if (raw === null) return denied("initial");
    const decision = decode(policy, raw);
    if (!decision) {
      slot.removeItem(storageKey);
      return denied("review");
    }
    if (evidence && evidence.verify(decision) !== true) return denied("blocked");
    return { choices: decision.choices, status: "saved" };
  } catch {
    return denied("blocked");
  }
}

export function decide(
  policy: Policy,
  choices: Choices,
  { storage, evidence }: Dependencies,
): Result {
  try {
    const slot = storage();
    // Invalidate earlier grants even if the next receipt or write fails.
    slot.removeItem(storageKey);
    if (!valid(policy, choices)) return denied("blocked");
    const decision = { policy, choices };
    if (evidence && evidence.record(decision) !== true) return denied("blocked");
    slot.setItem(storageKey, JSON.stringify(decision));
    return { choices, status: optional.some((key) => choices[key]) ? "saved" : "withdrawn" };
  } catch {
    return denied("blocked");
  }
}
