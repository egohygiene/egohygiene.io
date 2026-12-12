import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { lstat, mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join, parse, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { decodeReviewJson } from "./intelligence-review-json.mts";
import {
  unavailableOrganizationRoadmap,
  type OrganizationRoadmapPresentation,
} from "../apps/egohygiene.io/src/features/intelligence/organization-roadmap-types.ts";

const defaultRoot = fileURLToPath(
  new URL("../contracts/organization-intelligence/roadmap/", import.meta.url),
);
const wrapper = fileURLToPath(new URL("./intelligence_organization_roadmap.py", import.meta.url));
const sha = /^[a-f0-9]{64}$/;
const hash = (value: Uint8Array) => createHash("sha256").update(value).digest("hex");
const requireInput: (value: unknown) => asserts value = (value) => {
  if (!value) throw new Error("Organization roadmap input is incompatible");
};
const object = (value: unknown): Record<string, unknown> => {
  requireInput(value && typeof value === "object" && !Array.isArray(value));
  return value as Record<string, unknown>;
};
const closed = (value: unknown, keys: readonly string[]) => {
  const row = object(value);
  requireInput(
    Object.keys(row).length === keys.length && keys.every((key) => Object.hasOwn(row, key)),
  );
  return row;
};
async function regular(path: string, maximum: number): Promise<Buffer> {
  const absolute = resolve(path);
  for (let current = absolute; current !== parse(current).root; current = dirname(current))
    requireInput(!(await lstat(current)).isSymbolicLink());
  const stat = await lstat(absolute);
  requireInput(stat.isFile() && stat.size > 0 && stat.size <= maximum);
  const content = await readFile(absolute);
  requireInput(content.length <= maximum);
  return content;
}
export interface OrganizationRoadmapOptions {
  readonly organizationRoadmapFilename?: string;
  readonly organizationRoadmapExpectedSha256?: string;
  readonly organizationRoadmapAsOf?: string;
  /** Explicit local capsule seam for owner qualification, never selected by input data. */
  readonly organizationRoadmapRoot?: string;
  readonly allowedRepositories?: ReadonlySet<string>;
}

/** Standalone model intake: none of the nine Core collection domains are extended. */
export async function loadOrganizationRoadmap(
  options: OrganizationRoadmapOptions = {},
): Promise<OrganizationRoadmapPresentation> {
  const filename = options.organizationRoadmapFilename;
  const expected = options.organizationRoadmapExpectedSha256;
  const clock = options.organizationRoadmapAsOf;
  if (!filename && !expected && !clock) return unavailableOrganizationRoadmap;
  let temporary: string | undefined;
  try {
    requireInput(
      filename &&
        expected &&
        sha.test(expected) &&
        clock &&
        /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/.test(clock) &&
        new Date(clock).toISOString().replace(".000Z", "Z") === clock,
    );
    const bytes = await regular(filename, 16 * 1024 * 1024);
    requireInput(hash(bytes) === expected);
    const raw = object(decodeReviewJson(bytes));
    requireInput(raw["as_of"] === clock);
    const root = options.organizationRoadmapRoot ?? defaultRoot;
    const lock = closed(decodeReviewJson(await regular(join(root, "input-lock.json"), 65536)), [
      "repository",
      "revision",
      "schema",
      "contract_version",
      "files",
      "schema_files",
      "loading",
    ]);
    requireInput(
      lock["repository"] === "egohygiene/observatory" &&
        typeof lock["revision"] === "string" &&
        /^[a-f0-9]{40}$/.test(lock["revision"]) &&
        lock["schema"] === "egohygiene.observatory.organization-roadmap/v1" &&
        lock["contract_version"] === "1.0.0-alpha.1",
    );
    const pins = { ...object(lock["files"]), ...object(lock["schema_files"]) };
    const retained = new Map<string, Buffer>();
    requireInput(Object.keys(pins).length > 0 && Object.keys(pins).length <= 32);
    for (const [path, pin] of Object.entries(pins)) {
      requireInput(
        /^(?:src\/observatory|schemas)\/[A-Za-z0-9._/-]+$/.test(path) &&
          path.split("/").every((part) => part && ![".", ".."].includes(part)) &&
          typeof pin === "string" &&
          sha.test(pin),
      );
      const content = await regular(join(root, "owner", path), 2 * 1024 * 1024);
      requireInput(hash(content) === pin);
      retained.set(path, content);
    }
    temporary = await mkdtemp(join(tmpdir(), "organization-roadmap-owner-"));
    for (const [path, content] of retained) {
      const destination = join(temporary, path);
      await mkdir(dirname(destination), { recursive: true });
      await writeFile(destination, content, { flag: "wx" });
    }
    const projected = decodeReviewJson(
      execFileSync("python3", ["-B", "-I", wrapper, temporary, lock["revision"], expected], {
        input: bytes,
        timeout: 10000,
        maxBuffer: 16 * 1024 * 1024,
        stdio: ["pipe", "pipe", "pipe"],
      }),
    ) as unknown as OrganizationRoadmapPresentation;
    if (options.allowedRepositories) {
      requireInput(
        projected.strategy && options.allowedRepositories.has(projected.strategy.repository),
      );
      for (const node of projected.nodes) {
        requireInput(options.allowedRepositories.has(node.repository));
        for (const source of [...node.expectedSources, ...(node.observation?.sources ?? [])])
          requireInput(options.allowedRepositories.has(source.repository));
        for (const entity of node.observation?.evidence ?? [])
          requireInput(options.allowedRepositories.has(entity.repository));
      }
    }
    return Object.freeze(projected);
  } catch {
    return { ...unavailableOrganizationRoadmap, state: "incompatible", code: "INPUT_INCOMPATIBLE" };
  } finally {
    if (temporary) await rm(temporary, { recursive: true, force: true });
  }
}
