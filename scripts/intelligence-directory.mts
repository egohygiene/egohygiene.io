import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { lstat, mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join, parse, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import type {
  IntelligenceDirectory,
  RepositoryDirectoryEntry,
} from "../apps/egohygiene.io/src/features/intelligence/types.ts";
import { decodeReviewJson } from "./intelligence-review-json.mts";

const root = fileURLToPath(
  new URL("../contracts/organization-intelligence/directory/", import.meta.url),
);
const reviews = fileURLToPath(
  new URL("../contracts/organization-intelligence/reviews/", import.meta.url),
);
const legacyFiles = [
  "scripts/project_repository_directory.py",
  "docs/intelligence/repository-directory.json",
  "docs/intelligence/repository-directory.schema.json",
  "docs/intelligence/repositories.source.json",
  "docs/reviews/2026-11-13-organization-live-publication.json",
  "docs/reviews/2026-11-14-foundation-selected-ten.json",
];
const currentFiles = [
  ...legacyFiles.slice(0, 4),
  "docs/reviews/2026-11-14-organization-navigation-live.json",
  "docs/reviews/2026-12-08-consumer-publication-evidence.json",
  "docs/reviews/2026-12-08-directory-observations.json",
  "catalog/public-repositories.json",
];
const hash = (bytes: Uint8Array) => createHash("sha256").update(bytes).digest("hex");
const requireInput: (condition: unknown) => asserts condition = (condition) => {
  if (!condition) throw new Error("Repository directory admission denied");
};
const object = (value: unknown): Record<string, unknown> => {
  requireInput(value !== null && typeof value === "object" && !Array.isArray(value));
  return value as Record<string, unknown>;
};
const closed = (value: unknown, names: readonly string[]): Record<string, unknown> => {
  const record = object(value);
  requireInput(
    Object.keys(record).length === names.length &&
      names.every((name) => Object.hasOwn(record, name)),
  );
  return record;
};
async function readRegular(path: string): Promise<Buffer> {
  const absolute = resolve(path);
  for (let current = absolute; current !== parse(current).root; current = dirname(current))
    requireInput(!(await lstat(current)).isSymbolicLink());
  const info = await lstat(absolute);
  requireInput(info.isFile() && info.size > 0 && info.size <= 262144);
  const bytes = await readFile(absolute);
  requireInput(bytes.length <= 262144);
  return bytes;
}

/** Optional public navigation, independently admitted from Core model evidence.
 * The root override is a bounded local test seam, never a browser input. */
export async function loadRepositoryDirectory(
  options: { readonly root?: string; readonly allowedRepositories?: ReadonlySet<string> } = {},
): Promise<IntelligenceDirectory> {
  try {
    const directoryRoot = options.root ?? root;
    const candidate = object(
      decodeReviewJson(await readRegular(resolve(directoryRoot, "input-lock.json"))),
    );
    const current = Object.hasOwn(candidate, "catalog_path");
    const files = current ? currentFiles : legacyFiles;
    const lock = closed(candidate, [
      "schema",
      "owner",
      "revision",
      "payload_path",
      "schema_path",
      "validator_path",
      "files",
      ...(current ? ["catalog_path"] : []),
    ]);
    requireInput(
      lock["schema"] === "egohygiene.website.repository-directory-input-lock/v1" &&
        lock["owner"] === "egohygiene/.github" &&
        /^[a-f0-9]{40}$/.test(String(lock["revision"])) &&
        lock["payload_path"] === files[1] &&
        lock["schema_path"] === files[2] &&
        lock["validator_path"] === files[0] &&
        (!current || lock["catalog_path"] === "catalog/public-repositories.json"),
    );
    const pins = closed(lock["files"], files);
    const retained = new Map<string, Buffer>();
    for (const path of files) {
      requireInput(typeof pins[path] === "string" && /^[a-f0-9]{64}$/.test(pins[path]));
      const bytes = await readRegular(resolve(directoryRoot, "owner", path));
      requireInput(hash(bytes) === pins[path]);
      retained.set(path, bytes);
    }
    // Execute the retained verified bytes and resources, rather than reopening
    // mutable source after checking it. The stdlib owner validates/reproduces
    // the complete projection; no network or consumer code executes.
    const snapshot = await mkdtemp(join(tmpdir(), "repository-directory-owner-"));
    try {
      for (const [path, bytes] of retained) {
        const destination = join(snapshot, path);
        await mkdir(dirname(destination), { recursive: true });
        await writeFile(destination, bytes, { flag: "wx" });
      }
      execFileSync("python3", ["-I", join(snapshot, files[0] ?? ""), "--check"], {
        cwd: snapshot,
        timeout: 10000,
        maxBuffer: 4096,
        stdio: "pipe",
      });
    } finally {
      await rm(snapshot, { recursive: true, force: true });
    }
    const payload = object(decodeReviewJson(retained.get(files[1] ?? "") ?? new Uint8Array()));
    const source = object(payload["catalog"]);
    // Current directory admission is independent of historical Audit/Sanity
    // catalog pins. Legacy capsules retain their original review-catalog check.
    const catalogLock = current
      ? null
      : object(decodeReviewJson(await readRegular(resolve(reviews, "input-lock.json"))));
    const catalogPin = current ? source : object(object(catalogLock!["sources"])["catalog"]);
    const catalogBytes = current
      ? retained.get("catalog/public-repositories.json")!
      : await readRegular(resolve(reviews, "hygiene.public-repositories.v1.json"));
    requireInput(
      current
        ? catalogPin["repository"] === "egohygiene/hygiene" &&
            catalogPin["path"] === "catalog/public-repositories.json"
        : catalogPin["file"] === "hygiene.public-repositories.v1.json",
    );
    requireInput(hash(catalogBytes) === catalogPin["sha256"]);
    const catalog = object(decodeReviewJson(catalogBytes));
    requireInput(Array.isArray(catalog["repositories"]));
    const publicRows = new Map(
      catalog["repositories"]
        .map(object)
        .filter((row) => row["visibility"] === "public")
        .map((row) => [row["full_name"], row]),
    );
    requireInput(
      source["repository"] === catalogPin["repository"] &&
        source["revision"] === catalogPin["revision"] &&
        source["sha256"] === catalogPin["sha256"] &&
        source["path"] === catalogPin["path"],
    );
    requireInput(Array.isArray(payload["entries"]));
    const entries = payload["entries"] as RepositoryDirectoryEntry[];
    for (const entry of entries) {
      const admitted = publicRows.get(entry.repository);
      requireInput(admitted && admitted["repository_id"] === entry.repository_id);
    }
    const selected = entries.filter(
      (entry) => !options.allowedRepositories || options.allowedRepositories.has(entry.repository),
    );
    return {
      state: "admitted",
      source: {
        repository: "egohygiene/.github",
        revision: String(lock["revision"]),
        path: String(lock["payload_path"]),
        sha256: String(pins[String(lock["payload_path"])]),
        schemaSha256: String(pins[String(lock["schema_path"])]),
        validatorSha256: String(pins[String(lock["validator_path"])]),
      },
      catalog: payload["catalog"] as NonNullable<IntelligenceDirectory["catalog"]>,
      sourceInventory: payload["source_inventory"] as NonNullable<
        IntelligenceDirectory["sourceInventory"]
      >,
      entries: selected,
    };
  } catch {
    // A failed navigation input cannot erase independently admitted models or
    // disclose rejected payload identities, counts, diagnostics or local paths.
    return {
      state: "unavailable",
      source: null,
      catalog: null,
      sourceInventory: null,
      entries: [],
    };
  }
}
