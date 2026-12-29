/** Reconcile the immutable Holon register with directly declared website dependencies. */
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { parseArgs } from "node:util";

const revision = "77ec2f42468722e38061f1067dc00656399e1223";
const register = "catalog/frontend-capabilities.v1.json";
const expected = "ec69600921835477f78b757e45d07481fcb7bac209626339053454f54060e4e9";
// #15's requested inventory in order, comma-space separated with one final LF.
const original = "011f9ac6154009ba23770611922ae8b7d89f39da3f34834d36a217f2172076a5";
const native = {
  animation: "CSS transitions, Web Animations",
  canvas: "Canvas and SVG",
  diagrams: "SVG and semantic HTML tables",
  content: "HTML controls and the Selection API",
  documents: "File, Blob, browser print",
  validation: "Constraint Validation API and explicit parsers",
  media: "HTML media controls and Web Audio",
  "ai-search": "Intl.Segmenter and text matching for simple queries",
  realtime: "WebSocket or BroadcastChannel",
  state: "URL and component state",
  storage: "IndexedDB and Storage",
  network: "fetch and AbortController",
};

export function decisions(bytes) {
  if (createHash("sha256").update(bytes).digest("hex") !== expected)
    throw new Error("Review upstream register changes before updating the pin.");
  const input = JSON.parse(bytes);
  const names = input.candidates.map((candidate) => candidate.requested);
  if (
    names.length !== 189 ||
    input.source.sha256 !== original ||
    createHash("sha256")
      .update(`${names.join(", ")}\n`)
      .digest("hex") !== original
  )
    throw new Error("Reconcile the requested inventory with website #15.");
  return {
    source: `https://github.com/egohygiene/holon/blob/${revision}/${register}`,
    digest: expected,
    observed: input.observed,
    removal: input.removal,
    // No trial automatically qualifies for promotion. Use the shared review owners.
    requiredBeforePromotion: [
      "egohygiene/hygiene#26",
      "egohygiene/relay#44",
      "license and maintenance",
      "transitive advisories",
      "browser cost",
      "accessibility",
      "CSP",
      "privacy",
      "offline/failure fallback",
      "owner and removal rehearsal",
    ],
    candidates: input.candidates.map((row) => ({
      ...row,
      native: row.native ?? native[row.category],
      owner: "egohygiene/egohygiene.io#15",
      decision: "defer",
      transitiveRisk: "unreviewed",
      siteBundleDelta: null,
      // Distinguish retained site usage from approval of Holon's observed registry version.
      retained:
        row.resolved === "zod"
          ? { owner: "egohygiene/egohygiene.io#34", fixture: "tests/store/catalog.test.ts" }
          : null,
    })),
  };
}

/** Preview each upstream trial separately. Never resolve, install or execute candidates here. */
export function trialPlan(catalog) {
  const counts = { blocked: 0, deferred: 0, trial: 0 };
  const trials = [];
  let directUnpackedBytes = 0;
  for (const row of catalog.candidates) {
    if (!Object.hasOwn(counts, row.status)) throw new Error("Unknown Holon status.");
    counts[row.status]++;
    if (row.status !== "trial") continue;
    const { resolved, registry, fixture, lock_sha256 } = row;
    if (
      !resolved ||
      !registry?.version ||
      !registry.license ||
      !Number.isSafeInteger(registry.unpacked_bytes) ||
      registry.unpacked_bytes < 0 ||
      !fixture ||
      !/^[a-f0-9]{64}$/u.test(lock_sha256)
    )
      throw new Error("Incomplete Holon trial metadata.");
    directUnpackedBytes += registry.unpacked_bytes;
    trials.push({
      ...row,
      manifest: {
        name: "holon-frontend-trial",
        version: "0.0.0",
        private: true,
        dependencies: { [resolved]: registry.version },
      },
    });
  }
  return {
    mode: "plan",
    source: catalog.source,
    digest: catalog.digest,
    observed: catalog.observed,
    requested: catalog.candidates.map((row) => row.requested),
    counts,
    // Registry estimates exclude transitive packages and build tools. The
    // catalog pins disposable lock digests, but doesn't contain their bytes.
    impact: {
      directUnpackedBytes,
      workspaceLockDeltaBytes: 0,
      isolatedLockBytes: null,
      installedBytes: null,
    },
    removal: catalog.removal,
    requiredBeforePromotion: catalog.requiredBeforePromotion,
    trials,
  };
}

async function consumers() {
  const { default: ts } = await import("typescript");
  const root = JSON.parse(readFileSync("package.json", "utf8"));
  const direct = new Map();
  for (const section of ["dependencies", "devDependencies"]) {
    for (const [name, range] of Object.entries(root[section])) {
      const installed = JSON.parse(readFileSync(`node_modules/${name}/package.json`, "utf8"));
      direct.set(name, { section, range, installed: installed.version, imports: [] });
    }
  }
  const files = execFileSync("git", ["ls-files", "-z"], { encoding: "utf8" }).split("\0");
  for (const file of files) {
    if (!/\.[cm]?[tj]sx?$/u.test(file) || file.startsWith("tests/fixtures/")) continue;
    const info = ts.preProcessFile(readFileSync(file, "utf8"), true, true);
    const imports = new Set(
      info.importedFiles.map(({ fileName }) =>
        fileName
          .split("/")
          .slice(0, fileName.startsWith("@") ? 2 : 1)
          .join("/"),
      ),
    );
    for (const name of imports) direct.get(name)?.imports.push(file);
  }
  return Object.fromEntries(direct);
}

if (import.meta.main) {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: { plan: { type: "boolean" } },
  });
  if (positionals.length !== 1 || !positionals[0])
    throw new Error(
      "Usage: node scripts/capability-inventory.mjs [--plan] <local-holon-repository>",
    );
  const catalog = decisions(
    execFileSync("git", ["-C", positionals[0], "show", `${revision}:${register}`], {
      env: { ...process.env, GIT_NO_LAZY_FETCH: "1" },
    }),
  );
  const report = values.plan ? trialPlan(catalog) : { ...catalog, root: await consumers() };
  process.stdout.write(`${JSON.stringify(report, null, 2)}\n`);
}
