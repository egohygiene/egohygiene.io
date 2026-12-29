/** Reconcile the immutable Holon register with directly declared website dependencies. */
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import ts from "typescript";

const revision = "77ec2f42468722e38061f1067dc00656399e1223";
const register = "catalog/frontend-capabilities.v1.json";
const expected = "ec69600921835477f78b757e45d07481fcb7bac209626339053454f54060e4e9";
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

function consumers() {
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
  const holon = process.argv[2];
  if (!holon) throw new Error("Provide a local Holon repository containing the pinned revision.");
  const catalog = decisions(execFileSync("git", ["-C", holon, "show", `${revision}:${register}`]));
  process.stdout.write(`${JSON.stringify({ ...catalog, root: consumers() }, null, 2)}\n`);
}
