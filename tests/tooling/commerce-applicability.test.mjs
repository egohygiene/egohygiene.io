import assert from "node:assert/strict";
import test from "node:test";
import { evaluateCommerce } from "../../scripts/commerce-applicability.mts";

const today = "2026-12-29";
const sale = {
  version: 1,
  activity: "sale",
  offer: "demo",
  provider: "example",
  region: "US",
  controls: [],
};
const inspect = (scope, reviews = []) => evaluateCommerce({ scope, reviews }, today);
function review(scope, policy, responsibility = "provider") {
  return {
    scope,
    policy,
    responsibility,
    reviewer: "operations",
    rationale: "The synthetic hosted agreement assigns this duty.",
    source: "https://example.org/public-terms",
    reviewedOn: "2026-12-01",
    validThrough: "2027-01-01",
  };
}
const policies = (scope) => inspect(scope).decisions.map(({ policy }) => policy);

test("no commerce is distinct from unresolved activity or territory", () => {
  const preview = { ...sale, activity: "none", offer: null, region: null, provider: null };
  assert.deepEqual(inspect(preview), { status: "not_applicable", decisions: [] });
  assert.throws(() => inspect({ ...preview, controls: ["identity"] }));
  for (const scope of [
    { ...preview, activity: "unknown" },
    { ...sale, region: null },
    { ...sale, offer: null },
  ])
    assert.equal(inspect(scope).status, "blocked");
});

test("ordinary and recurring billing require separate disclosures without inferring identity checks", () => {
  const terms = ["billing", "paymentMethods", "tax", "refunds", "orderSupport"];
  assert.deepEqual(policies(sale), terms);
  const subscription = { ...sale, activity: "subscription" };
  const recurring = [...terms, "renewal", "cancellation"];
  assert.deepEqual(policies(subscription), recurring);
  const records = recurring.map((key) =>
    review(subscription, key, key === "orderSupport" ? "operator" : "provider"),
  );
  assert.equal(inspect(subscription, records.slice(1)).status, "blocked");
  const result = inspect(subscription, records);
  assert.equal(result.status, "reviewed");
  assert.deepEqual(result.decisions[0], {
    policy: "billing",
    state: "required",
    owner: "provider",
  });
  assert.deepEqual(result.decisions[4], {
    policy: "orderSupport",
    state: "required",
    owner: "operator",
  });
  assert.doesNotMatch(JSON.stringify(result), /example|demo|synthetic/);
});

test("seller, payout, facilitation and stored-value questions follow the actual flow", () => {
  const marketplace = { ...sale, activity: "marketplace" };
  assert.deepEqual(policies(marketplace).slice(-4), [
    "sellerTerms",
    "sellerVerification",
    "restrictions",
    "verificationPrivacy",
  ]);
  assert.deepEqual(policies({ ...sale, activity: "payout" }), [
    "payoutTerms",
    "tax",
    "restrictions",
  ]);
  assert.ok(policies({ ...sale, activity: "facilitator" }).includes("settlement"));
  for (const control of ["storedValue", "moneyTransmission"])
    assert.ok(policies({ ...sale, controls: [control] }).includes("financialRisk"));
  const direct = { ...sale, provider: null };
  assert.equal(inspect(direct, [review(direct, "billing")]).decisions[0].state, "blocked");
});

test("identity and financial controls need matching, current qualified reviews, even for delegated controls", () => {
  const controls = ["identity", "beneficialOwnership", "sanctions", "aml", "kyc"];
  const flow = { ...sale, activity: "regulated", controls };
  const records = policies(flow).map((key) => review(flow, key, "shared"));
  const pending = inspect(flow, records);
  assert.ok(pending.decisions.every(({ state }) => state === "requires_legal_review"));
  const legal = records.map((row) => ({ ...row, reviewer: "legal_compliance" }));
  assert.equal(inspect(flow, legal).status, "reviewed");
  for (const change of [
    { reviewedOn: "2026-12-30" },
    { validThrough: "2026-12-28" },
    ...[
      { offer: "other" },
      { provider: "other" },
      { region: "CA" },
      { activity: "sale" },
      { controls: [] },
    ].map((delta) => ({ scope: { ...flow, ...delta } })),
  ]) {
    const changed = legal.map((row) => (row.policy === "aml" ? { ...row, ...change } : row));
    assert.equal(inspect(flow, changed).status, "blocked");
  }
});

test("reject unknown fields, unscoped assertions, duplicate decisions and unsafe evidence without echoing records", () => {
  const row = review(sale, "billing");
  for (const reviews of [
    [review(sale, "kyc")],
    [row, row],
    [{ ...row, rationale: " " }],
    [{ ...row, customer: "sensitive" }],
    ...[
      "http://example.org",
      "https://user@example.org",
      "https://example.org/?token=sensitive",
      "https://example.org/#private",
    ].map((source) => [{ ...row, source }]),
  ])
    assert.throws(
      () => inspect(sale, reviews),
      (error) => !error.message.includes("sensitive"),
    );
  assert.throws(() => inspect({ ...sale, version: 2 }));
  assert.throws(
    () => inspect({ ...sale, identityDocument: "sensitive" }),
    /Invalid commerce review/,
  );
});
