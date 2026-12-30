/** Offline only. Resolve public product facts once, then project each directory's checklist. */
import { readFileSync } from "node:fs";
import { parseArgs } from "node:util";
import { z } from "zod";
import { products } from "../apps/egohygiene.io/src/content/products.ts";
import registry from "../contracts/launch/channels.v1.json" with { type: "json" };
import website from "../package.json" with { type: "json" };

const text = z.string().trim().min(1);
const id = z.string().regex(/^[a-z][a-z0-9-]*$/);
const count = z.number().int().positive();
const digest = z.string().regex(/^[a-f0-9]{64}$/);
const date = z.iso.date();
const unique = (item) => z.array(item).refine((items) => new Set(items).size === items.length);
const url = z.url({ protocol: /^https$/, hostname: z.regexes.domain }).refine((value) => {
  const link = new URL(value);
  return (
    !link.username &&
    !link.password &&
    !link.search &&
    !link.hash &&
    !link.port &&
    !value.includes("\\") &&
    !/\s/u.test(value)
  );
});
const fields = z.enum([
  "name",
  "url",
  "source",
  "category",
  "categories",
  "tagline",
  "short",
  "medium",
  "long",
  "tags",
  "logo",
  "gallery",
  "role",
  "makers",
  "makerNote",
  "demo",
  "video",
  "pricing",
  "promo",
  "social",
  "license",
  "platforms",
  "instructions",
  "audience",
  "useCases",
  "pressKit",
  "changelog",
  "version",
  "docs",
  "whitepaper",
  "privacy",
  "security",
  "trust",
]);
const limits = z.strictObject({
  maxCharacters: z.partialRecord(fields, count).optional(),
  maxItems: z.partialRecord(z.enum(["tags", "categories"]), count).optional(),
  logo: z
    .strictObject({
      minSide: count,
      maxBytes: count.optional(),
      mediaTypes: unique(text).optional(),
    })
    .optional(),
});
const channelSchema = z.strictObject({
  id,
  name: text,
  url,
  submit: url,
  checkedOn: date,
  sources: unique(url).refine((rows) => rows.length > 0),
  eligibility: text,
  account: text,
  process: text,
  tier: z.enum(["free", "mixed", "paid"]),
  pricing: text,
  backlink: text,
  moderation: text,
  updates: text,
  policy: text,
  required: unique(fields),
  optional: unique(fields),
  holds: unique(text),
  limits: limits.optional(),
});
function host(link) {
  return new URL(link).hostname.replace(/^www\./u, "");
}

export function readRegistry(value) {
  const { channels } = z
    .strictObject({
      version: z.literal(1),
      automation: z.literal("manual-only"),
      channels: z.array(channelSchema).min(1),
    })
    .parse(value);
  const ids = new Set();
  const domains = new Set();
  for (const channel of channels) {
    const domain = host(channel.url);
    if (
      ids.has(channel.id) ||
      domains.has(domain) ||
      host(channel.submit) !== domain ||
      !channel.sources.every(
        (link) => host(link) === domain || host(link).endsWith(`.${domain}`),
      ) ||
      channel.required.some((key) => channel.optional.includes(key)) ||
      (!channel.required.length && !channel.holds.length)
    )
      throw new Error("Inconsistent launch registry.");
    ids.add(channel.id);
    domains.add(domain);
  }
  return channels;
}

// Consume the reviewed public projection. Ignore contacts, origin metadata and unselected people.
const approval = z.object({ id: text, subject: text });
const identity = z.object({
  schema: z.literal("identity.press-kit/v1"),
  project: z.object({
    id: text,
    kind: z.literal("product"),
    repository: url,
    displayName: text,
    tagline: text,
  }),
  source: z.object({ digest }),
  boilerplates: z.array(z.object({ kind: z.enum(["short", "paragraph", "long"]), text, approval })),
  team: z.array(z.object({ id: text, name: text, approval })),
  assets: z.array(z.object({ id: text, sha256: digest, mediaType: text, altText: text, approval })),
});
const media = z.strictObject({
  id: text,
  url,
  sha256: digest,
  width: count,
  height: count,
  bytes: count,
});
const release = z.strictObject({
  product: id,
  version: text,
  url,
  evidence: url,
  reviewedOn: date,
  validThrough: date,
  eligibleChannels: unique(id),
  pressKit: url,
  identityDigest: digest,
});
const details = z
  .strictObject({
    logo: media,
    gallery: z.array(media).min(1),
    tags: unique(text),
    categories: unique(text),
    role: z.enum(["maker", "hunter"]),
    makerIds: unique(text),
    makerNote: text,
    video: url,
    demo: url,
    pricing: text,
    promo: z.strictObject({ offer: text.max(25), code: text.max(15), endsOn: date.optional() }),
    social: unique(url),
    license: text,
    platforms: unique(text),
    instructions: text,
    audience: text,
    useCases: unique(text),
    changelog: url,
    docs: url,
    whitepaper: url,
    privacy: url,
    security: url,
    trust: url,
  })
  .partial();

const observation = z.strictObject({
  channel: id,
  version: text,
  on: date,
  status: z.enum([
    "draft-created",
    "scheduled",
    "submitted",
    "listed",
    "needs-changes",
    "rejected",
    "retired",
    "stale",
    "eligible-for-relaunch",
  ]),
  listing: url.optional(),
  outcome: z
    .strictObject({
      kind: z.enum(["feedback", "issue-reports", "qualified-inquiries"]),
      count: z.number().int().nonnegative(),
      evidence: url,
    })
    .optional(),
});
const supplement = z.strictObject({
  version: z.literal(1),
  product: id,
  release: release.optional(),
  identity: identity.optional(),
  details: details.default({}),
  history: z.array(observation).default([]),
});

function selected(list, key) {
  const matches = list.filter((item) => item.id === key);
  if (matches.length !== 1) throw new Error("Missing or ambiguous Identity reference.");
  return matches[0];
}
function brand(product, input) {
  const {
    identity: kit,
    release,
    details: { logo, gallery, makerIds },
  } = input;
  if (!kit) {
    if (logo || gallery || makerIds)
      throw new Error("Media and maker references require Identity evidence.");
    return {};
  }
  if (
    !release ||
    kit.project.id !== product.identifier ||
    kit.project.displayName !== product.name ||
    (product.repositoryUrl && kit.project.repository !== product.repositoryUrl) ||
    kit.source.digest !== release.identityDigest
  )
    throw new Error("Press kit does not match this release.");
  const asset = (row) => {
    const source = selected(kit.assets, row.id);
    if (row.sha256 !== source.sha256 || !source.mediaType.startsWith("image/"))
      throw new Error("Unverified launch image.");
    return { ...row, mediaType: source.mediaType, alt: source.altText };
  };
  const copy = Object.fromEntries(kit.boilerplates.map(({ kind, text }) => [kind, text]));
  if (Object.keys(copy).length !== kit.boilerplates.length)
    throw new Error("Ambiguous Identity copy.");
  return {
    tagline: kit.project.tagline,
    short: copy.short,
    medium: copy.paragraph,
    long: copy.long,
    logo: logo && asset(logo),
    gallery: gallery?.map(asset),
    makers: makerIds?.map((key) => selected(kit.team, key).name),
  };
}

function packageFacts(product, input) {
  const { makerIds, logo, gallery, ...copy } = input.details;
  const { release } = input;
  const facts = {
    ...copy,
    name: product.name,
    category: product.category,
    short: product.description,
    source: product.repositoryUrl ?? input.identity?.project.repository,
    version: release?.version,
    url: release?.url,
    pressKit: release?.pressKit,
  };
  for (const [key, value] of Object.entries(brand(product, input)))
    if (value !== undefined) facts[key] = value;
  return Object.fromEntries(
    Object.entries(facts).filter(([, v]) => v !== undefined && (!Array.isArray(v) || v.length)),
  );
}

function formatProblems(channel, facts) {
  const errors = [];
  const rules = channel.limits;
  for (const [field, limit] of Object.entries(rules?.maxCharacters ?? {})) {
    if (facts[field]?.length > limit) errors.push(`${field} exceeds ${limit} characters`);
  }
  for (const [field, limit] of Object.entries(rules?.maxItems ?? {})) {
    if (facts[field]?.length > limit) errors.push(`Choose at most ${limit} ${field}`);
  }
  return [...errors, ...logoProblems(facts.logo, rules?.logo)];
}

function logoProblems(logo, spec) {
  if (!logo || !spec) return [];
  const errors = [];
  if (logo.width !== logo.height || logo.width < spec.minSide)
    errors.push("Check square logo dimensions");
  if (logo.bytes > spec.maxBytes) errors.push("Logo exceeds byte limit");
  if (spec.mediaTypes && !spec.mediaTypes.includes(logo.mediaType))
    errors.push("Unsupported logo type");
  return errors;
}

function checkHistory(rows, channels, asOf) {
  const last = new Map();
  for (const row of rows) {
    const channel = channels.find((item) => item.id === row.channel);
    if (
      !channel ||
      row.on > asOf ||
      row.on < last.get(row.channel) ||
      (row.status === "listed" && !row.listing) ||
      (row.listing &&
        (host(row.listing) !== host(channel.url) ||
          new URL(row.listing).pathname === "/" ||
          new URL(row.listing).pathname === new URL(channel.submit).pathname))
    )
      throw new Error("Invalid listing history.");
    last.set(row.channel, row.on);
  }
}

function project(channel, facts, input, common, asOf) {
  const blockers = [...common, ...channel.holds, ...formatProblems(channel, facts)];
  if (!input.release?.eligibleChannels.includes(channel.id))
    blockers.push("Review fit for this channel");
  else if (input.release.reviewedOn < channel.checkedOn)
    blockers.push("Review fit against the updated channel profile");
  for (const field of channel.required) if (!facts[field]) blockers.push(`Missing ${field}`);
  if (channel.required.includes("role") && facts.role === "maker" && !facts.makers)
    blockers.push("Select an approved public maker");
  const keys = [...channel.required, ...channel.optional];
  if (keys.includes("promo") && facts.promo?.endsOn < asOf) blockers.push("Promotion has expired");
  const history = input.history.filter((row) => row.channel === channel.id);
  return {
    channel: channel.id,
    checklist: channel,
    fields: Object.fromEntries(
      keys.filter((key) => Object.hasOwn(facts, key)).map((key) => [key, facts[key]]),
    ),
    preparation: blockers.length ? "prerequisites-missing" : "package-ready",
    blockers,
    lastObserved: history.at(-1) ?? null,
    history,
  };
}

export function launchPacket(
  product,
  asOf,
  supplied = { version: 1, product: product.identifier },
) {
  date.parse(asOf);
  const input = supplement.parse(supplied);
  const channels = readRegistry(registry);
  const { release } = input;
  if (product.identifier !== input.product || (release && release.product !== input.product))
    throw new Error("Product mismatch.");
  if (
    channels.some((channel) => channel.checkedOn > asOf) ||
    release?.eligibleChannels.some((key) => !channels.some((channel) => channel.id === key))
  )
    throw new Error("Review registry date and channels.");
  checkHistory(input.history, channels, asOf);
  const facts = packageFacts(product, input);
  const blockers = [];
  if (product.status !== "available") blockers.push("Product not available in the site catalog");
  if (!release) blockers.push("Missing reviewed release and direct product URL");
  else if (release.reviewedOn > asOf || release.validThrough < asOf)
    blockers.push("Release review outside its valid dates");
  if (!input.identity) blockers.push("Missing approved product press kit");
  else if (!input.identity.boilerplates.some((row) => row.kind === "short") || !facts.long)
    blockers.push("Missing reviewed short or long press copy");

  return {
    version: 1,
    mode: "dry-run",
    automation: registry.automation,
    asOf,
    product: product.identifier,
    siteProfile: new URL(product.path, website.homepage).href,
    availability: product.status,
    readiness: blockers.length ? "not-ready" : "review-per-channel",
    review: release ?? null,
    facts,
    blockers,
    channels: channels.map((channel) => project(channel, facts, input, blockers, asOf)),
  };
}

if (import.meta.main) {
  try {
    const { values } = parseArgs({
      options: {
        product: { type: "string" },
        "as-of": { type: "string" },
        input: { type: "string" },
      },
    });
    const product = products.find((item) => item.identifier === values.product);
    if (!product) throw new Error("Unknown product.");
    const input = values.input ? JSON.parse(readFileSync(values.input, "utf8")) : undefined;
    const packet = launchPacket(product, values["as-of"], input);
    process.stdout.write(`${JSON.stringify(packet, null, 2)}\n`);
  } catch {
    process.stderr.write(
      "Check the product, --as-of date and public launch input. No packet created.\n",
    );
    process.exitCode = 1;
  }
}
