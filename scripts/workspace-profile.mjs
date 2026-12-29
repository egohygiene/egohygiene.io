/** Run a clean app-only build from a single commit. Never edit the developer's workspace. */
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { parseArgs } from "node:util";
import { gzipSync } from "node:zlib";

const shared = ["react", "react-dom", "@types/react", "@types/react-dom", "typescript"];
const profiles = {
  site: {
    app: "apps/egohygiene.io",
    root: [...shared, "zod", "vite", "@types/node", "parse5"],
    extra: ["contracts", "scripts", "assets/identity/source/egohygiene.png"],
  },
  lab: { app: "apps/playground", root: shared, extra: [] },
};

// Restrict the generated root importer. Keep each resolution, peer cohort, integrity
// and all package/snapshot blocks verbatim. Let frozen pnpm validate the projection.
export function projectRoot(manifest, lock, names, selectedProjects) {
  if (!lock.startsWith("lockfileVersion: '9.0'\n")) throw new Error("Review lockfile format");
  const start = lock.indexOf("\n  .:\n");
  const end = lock.indexOf("\n\n", start);
  if (start < 0 || end < 0) throw new Error("Missing root importer");
  const result = { ...manifest };
  const retained = new Set();
  const blocks = lock.slice(start + 1, end).split(/\n(?= {4}[^ ]| {6}[^ ])/u);
  const selected = blocks.filter((block) => {
    if (["  .:", "    dependencies:", "    devDependencies:"].includes(block)) return true;
    const match = /^ {6}'?([@\w./+-]+)'?:\n {8}specifier: .+\n {8}version: .+$/u.exec(block);
    if (!match) throw new Error("Review unexpected root dependency shape");
    if (!names.includes(match[1])) return false;
    retained.add(match[1]);
    return true;
  });
  for (const kind of ["dependencies", "devDependencies"]) {
    result[kind] = Object.fromEntries(
      Object.entries(manifest[kind]).filter(([name]) => retained.has(name)),
    );
  }
  if (retained.size !== names.length) throw new Error("Required root dependency missing");
  const packages = lock.indexOf("\npackages:\n", end);
  if (packages < 0) throw new Error("Missing package metadata");
  const importers = lock
    .slice(end, packages)
    .trimEnd()
    .split("\n\n")
    .filter(Boolean)
    .filter((block) => {
      const path = /^ {2}([^:]+):/u.exec(block)?.[1];
      if (!path) throw new Error("Review unexpected workspace importer");
      return selectedProjects.has(path);
    });
  if (importers.length !== selectedProjects.size) throw new Error("Missing workspace importer");
  return {
    manifest: result,
    lock:
      lock.slice(0, start + 1) +
      selected.join("\n") +
      "\n\n" +
      importers.join("\n\n") +
      "\n" +
      lock.slice(packages),
  };
}

const git = (...args) => execFileSync("git", args, { maxBuffer: 64 * 1024 * 1024 });
const read = (path) => readFileSync(path, "utf8");
const hash = (bytes) => createHash("sha256").update(bytes).digest("hex");

function stage(profile, cwd, commit) {
  const selected = new Set([profile.app]);
  const direct = new Set(profile.root);
  // Set iteration visits newly discovered workspace dependencies exactly once.
  for (const path of selected) {
    const manifest = JSON.parse(git("show", `${commit}:${path}/package.json`));
    for (const [name, range] of Object.entries({
      ...manifest.dependencies,
      ...manifest.devDependencies,
      ...manifest.peerDependencies,
    })) {
      if (range.startsWith("workspace:")) {
        if (!/^@egohygiene\/[a-z0-9-]+$/u.test(name)) throw new Error(`Unknown workspace ${name}`);
        selected.add(`packages/${name.split("/")[1]}`);
      } else direct.add(name);
    }
  }
  const archive = git(
    "archive",
    commit,
    "package.json",
    "pnpm-lock.yaml",
    "pnpm-workspace.yaml",
    "tsconfig.base.json",
    ...selected,
    ...profile.extra,
  );
  execFileSync("tar", ["xf", "-"], { cwd, input: archive });
  if (profile === profiles.site) mkdirSync(join(cwd, "apps/playground")); // Reserved guard path, no lab code.
  const root = join(cwd, "package.json");
  const lockPath = join(cwd, "pnpm-lock.yaml");
  const project = projectRoot(JSON.parse(read(root)), read(lockPath), profile.root, selected);
  writeFileSync(root, `${JSON.stringify(project.manifest, null, 2)}\n`);
  writeFileSync(lockPath, project.lock);
  return { direct: [...direct].sort(), lock: project.lock };
}

// Independent gzip streams approximate per-resource transfer. File lists
// describe the build, not which chunks a particular interaction will load.
export function measureOutput(dist) {
  const paths = readdirSync(dist, { recursive: true, withFileTypes: true })
    .filter((file) => file.isFile())
    .map((file) => join(file.parentPath, file.name).slice(dist.length + 1))
    .sort();
  let bytes = 0;
  let gzipBytes = 0;
  const scripts = [];
  const output = paths.map((path) => {
    const data = readFileSync(join(dist, path));
    const gzip = gzipSync(data, { level: 9 }).length;
    bytes += data.length;
    gzipBytes += gzip;
    if (/\.m?js$/u.test(path)) scripts.push({ path, bytes: data.length, gzipBytes: gzip });
    return [path, hash(data)];
  });
  return {
    files: paths.length,
    outputSha256: hash(JSON.stringify(output)),
    bytes,
    gzipBytes,
    scripts,
  };
}

function run() {
  const { positionals, values } = parseArgs({
    allowPositionals: true,
    options: {
      keep: { type: "boolean" },
      offline: { type: "boolean" },
      "store-dir": { type: "string" },
    },
  });
  if (positionals.length !== 1 || !Object.hasOwn(profiles, positionals[0]))
    throw new Error("Expected site or lab");
  const profile = profiles[positionals[0]];
  const commit = git("rev-parse", "HEAD").toString().trim();
  const cwd = mkdtempSync(join(tmpdir(), "egohygiene-profile-"));
  try {
    const { direct, lock } = stage(profile, cwd, commit);
    const execute = (bin, args, dir = cwd) =>
      execFileSync(bin, args, { cwd: dir, stdio: "inherit" });
    const args = ["install", "--frozen-lockfile", "--ignore-scripts"];
    if (values.offline) args.push("--offline");
    if (values["store-dir"]) args.push(`--store-dir=${resolve(values["store-dir"])}`);
    execute("pnpm", args);
    if (read(join(cwd, "pnpm-lock.yaml")) !== lock) throw new Error("Install changed lockfile");
    execute(process.execPath, [
      "node_modules/typescript/bin/tsc",
      "--noEmit",
      "-p",
      `${profile.app}/tsconfig.app.json`,
    ]);
    const app = join(cwd, profile.app);
    if (profile === profiles.site) {
      execute(process.execPath, ["scripts/store-catalog.mts", "validate"]);
      execute(process.execPath, ["../../scripts/build-public-site.mts"], app);
    } else execute(process.execPath, ["node_modules/vite/bin/vite.js", "build"], app);
    const dist = join(app, "dist");
    const virtualStore = readdirSync(join(cwd, "node_modules/.pnpm"), {
      withFileTypes: true,
    }).filter((e) => e.isDirectory() && e.name !== "node_modules");
    process.stdout.write(
      `${JSON.stringify({
        commit,
        profile: positionals[0],
        direct,
        packages: virtualStore.length,
        lockBytes: Buffer.byteLength(lock),
        ...measureOutput(dist),
      })}\n`,
    );
  } finally {
    if (values.keep) process.stdout.write(`Retained disposable build at ${cwd}\n`);
    else rmSync(cwd, { recursive: true, force: true });
  }
}

if (import.meta.main) run();
