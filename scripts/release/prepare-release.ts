import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  existsSync,
  lstatSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";

const digest = (data: Buffer | string) => createHash("sha256").update(data).digest("hex");
const read = (path: string) => readFileSync(path, "utf8");
const json = (path: string) => JSON.parse(read(path));
const app = "apps/egohygiene.io/package.json";
const declaration = ".egohygiene/release.json";

export function plan(root: string, requested?: string) {
  const config = json(join(root, declaration));
  assert.equal(config.schema_version, "egohygiene.repository-release/v1");
  assert.equal(config.repository.id, "egohygiene/egohygiene.io");
  assert.equal(config.repository.release_profile, "static-site");
  assert.equal(config.release.immutable_tags, true);
  assert.equal(config.release.tag_prefix, "v");
  assert.equal(config.changelog.path, "CHANGELOG.md");
  assert.deepEqual(config.components, [
    { id: "website", kind: "static-site", version_authority: { kind: "package-json", path: app } },
  ]);
  const version: string = json(join(root, app)).version;
  assert.match(version, /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/);
  const tag = `v${version}`;
  if (requested !== undefined) assert.equal(requested, tag, "Candidate differs from app version");
  const files = [
    "package.json",
    ...["apps", "packages"].flatMap((group) =>
      readdirSync(join(root, group), { withFileTypes: true })
        .filter(
          (dir) => dir.isDirectory() && !dir.name.startsWith(".") && dir.name !== "node_modules",
        )
        .map((dir) => `${group}/${dir.name}/package.json`)
        .sort(),
    ),
  ];
  for (const file of files) {
    const manifest = json(join(root, file));
    assert.equal(manifest.private, true, `${file} must remain private`);
    assert.equal(manifest.version, version, `${file} differs from ${app}`);
  }
  const changelog = read(join(root, "CHANGELOG.md"));
  const sections = changelog.split(/^## \[Unreleased\]\s*$/m);
  assert.equal(sections.length, 2, "Expected one Unreleased heading");
  const changes = sections[1]?.split(/^## /m)[0] ?? "";
  assert.match(changes, /^- \S/m, "No pending changes");
  assert(!changelog.includes(`## [${version}]`), "Candidate already promoted");
  return {
    profile: "static-site",
    component: "website",
    tag,
    files,
    changes: changes.trim(),
    rollback: config.evidence.rollback,
  };
}

export function inventory(directory: string) {
  assert(lstatSync(directory).isDirectory(), "Expected regular output directory");
  const paths = readdirSync(directory, { encoding: "utf8", recursive: true }).sort();
  const files = paths.flatMap((path) => {
    const target = join(directory, path);
    const info = lstatSync(target);
    if (info.isDirectory()) return [];
    assert(info.isFile(), `Unsupported output: ${path}`);
    return [{ path, bytes: info.size, sha256: digest(readFileSync(target)) }];
  });
  assert(
    files.some((file) => file.path === "index.html" && file.bytes > 0),
    "Missing homepage",
  );
  assert(
    files.some((file) => file.path === "public-routes.json" && file.bytes > 0),
    "Missing public routes",
  );
  return { files, sha256: digest(JSON.stringify(files)) };
}

function cleanSource() {
  const git = (...args: string[]) => execFileSync("git", args, { encoding: "utf8" }).trim();
  assert.equal(
    git("status", "--porcelain", "--untracked-files=all"),
    "",
    "A clean checkout is required",
  );
  return git("rev-parse", "HEAD");
}

function main() {
  const [mode, ...extra] = process.argv.slice(2);
  assert(
    mode && ["plan", "prepare", "verify", "publish"].includes(mode) && !extra.length,
    "Choose plan, prepare, verify or publish",
  );
  if (mode === "publish")
    throw Error(
      "Publication disabled. Follow docs/contributing/releases.md for the separate review and hosting handoffs.",
    );
  const env = process.env;
  const selected = plan(".", env["RELEASE_VERSION"]);
  if (mode === "plan") {
    console.log(JSON.stringify(selected, null, 2));
    return;
  }
  const source = cleanSource();
  const node = read(".tool-versions").match(/^nodejs (\S+)$/m)?.[1];
  assert.equal(process.versions.node, node, "Use pinned Node");
  const pnpm = execFileSync("pnpm", ["--version"], { encoding: "utf8" }).trim();
  assert.equal(json("package.json").packageManager, `pnpm@${pnpm}`, "Use pinned pnpm");
  const directory = ".cache/release";
  const destination = join(directory, `${source}.json`);
  const previous = mode === "verify" || existsSync(destination) ? read(destination) : null;
  // Use the same two steps as pnpm build without permitting an implicit install.
  execFileSync(process.execPath, ["scripts/store-catalog.mts", "validate"], { stdio: "inherit" });
  execFileSync(process.execPath, ["../../scripts/build-public-site.mts"], {
    cwd: "apps/egohygiene.io",
    stdio: "inherit",
    env: { ...env, VITE_STORE_PREVIEW: "false", VITE_STORE_STUDIO: "false" },
  });
  const artifact = inventory("apps/egohygiene.io/dist");
  assert.equal(cleanSource(), source, "Source changed during the build");
  const receipt =
    JSON.stringify(
      {
        source,
        node,
        pnpm,
        selected,
        lockfile: digest(read("pnpm-lock.yaml")),
        artifact,
        published: false,
        deployed: false,
      },
      null,
      2,
    ) + "\n";
  if (previous === null) {
    mkdirSync(directory, { recursive: true });
    writeFileSync(destination, receipt, { flag: "wx" });
  } else {
    assert.equal(digest(receipt), digest(previous), "Build differs from the prepared candidate");
  }
  console.log(
    JSON.stringify({
      mode,
      source,
      tag: selected.tag,
      files: artifact.files.length,
      sha256: artifact.sha256,
      destination,
    }),
  );
}

if (import.meta.main) main();
