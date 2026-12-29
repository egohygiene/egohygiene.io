import { isDeepStrictEqual } from "node:util";
import { z } from "zod";

// Review inputs for a single offer. These are questions to resolve, never legal findings.
const merchant = ["billing", "paymentMethods", "tax", "refunds", "orderSupport"] as const;
const activity = {
  none: [],
  sale: merchant,
  subscription: [...merchant, "renewal", "cancellation"],
  marketplace: [...merchant, "sellerTerms", "sellerVerification", "restrictions"],
  payout: ["payoutTerms", "tax", "restrictions"],
  facilitator: ["paymentMethods", "settlement", "restrictions", "financialRisk"],
  regulated: ["restrictions", "financialRisk"],
  unknown: [],
} as const;

const controls = [
  "identity",
  "beneficialOwnership",
  "sanctions",
  "aml",
  "kyc",
  "storedValue",
  "moneyTransmission",
] as const;
const policy = z.enum([
  ...merchant,
  "renewal",
  "cancellation",
  "sellerTerms",
  "sellerVerification",
  "restrictions",
  "payoutTerms",
  "settlement",
  "financialRisk",
  "verificationPrivacy",
  ...controls,
]);
type Policy = z.infer<typeof policy>;
const qualified = new Set<Policy>([
  ...controls,
  "sellerVerification",
  "verificationPrivacy",
  "financialRisk",
  "restrictions",
]);

const publicId = z.string().regex(/^[a-z][a-z0-9-]{0,63}$/);
const scope = z.strictObject({
  version: z.literal(1),
  activity: z.enum(Object.keys(activity) as (keyof typeof activity)[]),
  offer: publicId.nullable(),
  provider: publicId.nullable(),
  region: z
    .string()
    .regex(/^[A-Z]{2}$/)
    .nullable(),
  controls: z.array(z.enum(controls)).refine((items) => new Set(items).size === items.length),
});

const reference = z.url({ protocol: /^https$/, hostname: z.regexes.domain }).refine((value) => {
  const url = new URL(value);
  return !url.username && !url.password && !url.search && !url.hash && !url.port;
});
const review = z.strictObject({
  scope,
  policy,
  responsibility: z.enum(["provider", "operator", "shared", "not_applicable", "informational"]),
  reviewer: z.enum(["operations", "legal_compliance"]),
  rationale: z.string().trim().min(12).max(500),
  source: reference,
  reviewedOn: z.iso.date(),
  validThrough: z.iso.date(),
});
const input = z.strictObject({
  scope,
  reviews: z.array(review),
});

function requestedPolicies(profile: z.infer<typeof scope>) {
  const requested = new Set<Policy>(activity[profile.activity]);
  for (const control of profile.controls) requested.add(control);
  const verification: Policy[] = ["identity", "beneficialOwnership", "sellerVerification", "kyc"];
  if (verification.some((key) => requested.has(key))) requested.add("verificationPrivacy");
  if (requested.has("storedValue") || requested.has("moneyTransmission")) {
    requested.add("financialRisk");
    requested.add("restrictions");
  }
  return requested;
}

/** Tooling only. Never export review text, URLs, identifiers or customer data into site artifacts. */
export function evaluateCommerce(value: unknown, asOf: string) {
  const parsed = input.safeParse(value);
  if (!parsed.success || !z.iso.date().safeParse(asOf).success) {
    throw new Error("Invalid commerce review.");
  }
  const { scope: profile, reviews } = parsed.data;
  if (profile.activity === "unknown") return { status: "blocked", decisions: [] } as const;
  if (profile.activity === "none") {
    if (profile.offer || profile.provider || profile.controls.length || reviews.length)
      throw new Error("No-commerce profile contains commerce facts.");
    return { status: "not_applicable", decisions: [] } as const;
  }
  if (!profile.offer || !profile.region) return { status: "blocked", decisions: [] } as const;
  const policies = requestedPolicies(profile);
  const byPolicy = new Map<Policy, z.infer<typeof review>>();
  for (const record of reviews) {
    if (!policies.has(record.policy) || byPolicy.has(record.policy))
      throw new Error("Unexpected or duplicate commerce review.");
    byPolicy.set(record.policy, record);
  }
  const decisions = Array.from(policies, (key) => decide(profile, key, byPolicy.get(key), asOf));
  return {
    status: decisions.every(({ state }) =>
      ["required", "optional", "not_applicable"].includes(state),
    )
      ? "reviewed"
      : "blocked",
    decisions,
  };
}

function decide(
  profile: z.infer<typeof scope>,
  key: Policy,
  record: z.infer<typeof review> | undefined,
  asOf: string,
) {
  const needsLegal = qualified.has(key) || ["regulated", "facilitator"].includes(profile.activity);
  if (
    !record ||
    !isDeepStrictEqual(record.scope, profile) ||
    record.reviewedOn > asOf ||
    record.validThrough < asOf ||
    (needsLegal && record.reviewer !== "legal_compliance")
  ) {
    return {
      policy: key,
      state: needsLegal ? "requires_legal_review" : "requires_operational_evidence",
    };
  }
  const owner = record.responsibility;
  if ((owner === "provider" || owner === "shared") && !profile.provider)
    return { policy: key, state: "blocked" };
  if (owner === "not_applicable" || owner === "informational")
    return { policy: key, state: owner === "informational" ? "optional" : owner };
  return { policy: key, state: "required", owner };
}
