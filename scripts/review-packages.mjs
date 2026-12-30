/** Offline package rehearsal for #18. All build and pack outputs stay in disposable directories. */
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  copyFileSync,
  cpSync,
  mkdirSync,
  mkdtempDisposableSync,
  readdirSync,
  readFileSync,
  realpathSync,
  writeFileSync,
} from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { dirname, join, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { build } from "vite";

const root = fileURLToPath(new URL("../", import.meta.url));
const require = createRequire(import.meta.url);
const read = (file) => readFileSync(file, "utf8");
const json = (file, value) => writeFileSync(file, JSON.stringify(value, null, 2));
const digest = (file) => createHash("sha256").update(readFileSync(file)).digest("hex");
const candidate = "@egohygiene/design-tokens";
const source = join(root, "packages/design-tokens");
const dispositions = {
  "api-client": "internal",
  config: "internal",
  content: "internal",
  "design-tokens": "private-trial",
  i18n: "defer",
  icons: "defer",
  knowledge: "internal",
  schemas: "internal",
  themes: "defer",
  ui: "defer",
  utilities: "defer",
  visualizations: "defer",
};

export function auditPackages(directory = join(root, "packages")) {
  const folders = readdirSync(directory, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() || entry.isSymbolicLink())
    .map((entry) => entry.name)
    .sort();
  assert.deepEqual(folders, Object.keys(dispositions).sort(), "Review the package inventory");
  return folders.map((folder) => {
    const file = join(directory, folder, "package.json");
    assert.equal(realpathSync(file), file, "Unexpected manifest link");
    const manifest = JSON.parse(read(file));
    assert.equal(manifest.private, true, "All packages must remain private");
    assert.equal(manifest.name, `@egohygiene/${folder}`);
    if (manifest.name === candidate) {
      assert.match(manifest.version, /^\d+\.\d+\.\d+$/u);
      assert.equal(manifest.type, "module");
      assert.deepEqual(manifest.exports, {
        ".": "./src/index.ts",
        "./styles.css": "./src/generated.css",
        "./generated": "./src/generated.ts",
      });
      for (const key of ["dependencies", "optionalDependencies", "peerDependencies"])
        assert.deepEqual(manifest[key] ?? {}, {}, "Review new token dependencies");
    }
    return {
      name: manifest.name,
      version: manifest.version,
      disposition: dispositions[folder],
      manifestSha256: digest(file),
    };
  });
}

function run(cwd, bin, args) {
  return execFileSync(bin, args, {
    cwd,
    encoding: "utf8",
    timeout: 60_000,
    env: {
      PATH: process.env.PATH,
      HOME: dirname(cwd),
      npm_config_offline: "true",
      npm_config_ignore_scripts: "true",
    },
  });
}

function compile(directory, options, files) {
  json(join(directory, "tsconfig.json"), {
    compilerOptions: {
      target: "ES2022",
      module: "NodeNext",
      strict: true,
      noEmitOnError: true,
      ...options,
    },
    files,
  });
  run(directory, process.execPath, [require.resolve("typescript/bin/tsc"), "--project", "."]);
}

function npmPack(cwd, args) {
  // npm 11 reports an array. npm 12 keys the receipts by package name.
  const output = run(cwd, "npm", ["pack", "--offline", "--ignore-scripts", "--json", ...args]);
  return Object.values(JSON.parse(output));
}

function pack(directory, version) {
  const stage = join(directory, "candidate");
  const src = join(stage, "src");
  mkdirSync(join(stage, "scripts"), { recursive: true });
  cpSync(join(source, "src/tokens"), join(src, "tokens"), { recursive: true });
  copyFileSync(join(source, "scripts/build-tokens.ts"), join(stage, "scripts/build-tokens.ts"));
  json(join(stage, "package.json"), {
    name: candidate,
    version: `${version}-review.0`,
    private: true,
    license: "UNLICENSED",
    type: "module",
    files: ["dist"],
    sideEffects: ["./dist/styles.css"],
    exports: {
      ".": { types: "./dist/index.d.ts", import: "./dist/index.js" },
      "./generated": { types: "./dist/generated.d.ts", import: "./dist/generated.js" },
      "./styles.css": { types: "./dist/styles.css.d.ts", default: "./dist/styles.css" },
    },
  });
  run(stage, process.execPath, ["scripts/build-tokens.ts"]);
  for (const file of ["generated.ts", "generated.css"]) {
    assert.equal(digest(join(src, file)), digest(join(source, "src", file)), `Stale ${file}`);
  }
  const entry = read(join(source, "src/index.ts"));
  assert.equal(entry.trim(), 'export { tokens } from "./generated";');
  writeFileSync(join(src, "index.ts"), entry.replace("./generated", "./generated.js"));
  compile(stage, { declaration: true, outDir: "dist", types: [] }, ["src/index.ts"]);
  copyFileSync(join(src, "generated.css"), join(stage, "dist/styles.css"));
  writeFileSync(join(stage, "dist/styles.css.d.ts"), "export {};\n");
  const [packed] = npmPack(stage, ["--pack-destination", directory]);
  const files = packed.files.map((entry) => entry.path).sort();
  assert.deepEqual(files, [
    "dist/generated.d.ts",
    "dist/generated.js",
    "dist/index.d.ts",
    "dist/index.js",
    "dist/styles.css",
    "dist/styles.css.d.ts",
    "package.json",
  ]);
  const tarball = join(directory, packed.filename);
  return {
    tarball,
    receipt: {
      name: packed.name,
      version: packed.version,
      files,
      bytes: packed.size,
      sha256: digest(tarball),
    },
  };
}

function install(directory, tarball) {
  const fixture = join(directory, "consumer");
  mkdirSync(fixture);
  // npm 11.19 tries to resolve development dependencies of local directories
  // offline. Install only tarballs, including the frozen runtime and its types.
  const manifests = new Map();
  for (const name of ["react", "react-dom", "@types/react", "@types/react-dom"]) {
    const manifest = require.resolve(`${name}/package.json`);
    manifests.set(name, manifest);
    for (const dep of Object.keys(JSON.parse(read(manifest)).dependencies ?? {})) {
      assert.ok(["scheduler", "csstype"].includes(dep), "Review React dependency changes");
      manifests.set(dep, createRequire(manifest).resolve(`${dep}/package.json`));
    }
  }
  const vendor = join(directory, "vendor");
  for (const [name, manifest] of manifests) {
    cpSync(dirname(manifest), join(vendor, name), {
      recursive: true,
      filter: (path) => !path.endsWith(`${sep}node_modules`),
    });
  }
  const archives = npmPack(
    vendor,
    Array.from(manifests.keys(), (name) => `./${name}`),
  );
  assert.deepEqual(new Set(archives.map(({ name }) => name)), new Set(manifests.keys()));
  const dependencies = { [candidate]: `file:${tarball}` };
  for (const { name, filename } of archives) {
    dependencies[name] = `file:${join(vendor, filename)}`;
  }
  json(join(fixture, "package.json"), {
    name: "external-review",
    private: true,
    type: "module",
    dependencies,
  });
  run(fixture, "npm", [
    "install",
    "--offline",
    "--ignore-scripts",
    "--no-audit",
    "--no-fund",
    "--no-package-lock",
  ]);
  const installed = {};
  for (const name of Object.keys(dependencies)) {
    const path = join(fixture, "node_modules", name);
    assert.equal(realpathSync(path), path, `Unexpected link for ${name}`);
    const manifest = JSON.parse(read(join(path, "package.json")));
    assert.equal(manifest.name, name);
    if (manifests.has(name))
      assert.equal(manifest.version, JSON.parse(read(manifests.get(name))).version);
    installed[name] = manifest.version;
  }
  for (const file of ["index.html", "main.tsx", "server.mjs", "unused.js"]) {
    copyFileSync(join(root, "tests/package-review", file), join(fixture, file));
  }
  compile(fixture, { noEmit: true, noUncheckedSideEffectImports: true, jsx: "react-jsx" }, [
    "main.tsx",
  ]);
  run(fixture, process.execPath, ["server.mjs"]);
  return { fixture, installed };
}

async function browserCheck(fixture) {
  const { chromium } = await import("@playwright/test");
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ serviceWorkers: "block" });
    const origin = "https://fixture.invalid";
    const paths = new Map(
      readdirSync(join(fixture, "dist"), { recursive: true, withFileTypes: true })
        .filter((item) => item.isFile())
        .map((item) => {
          const file = join(item.parentPath, item.name);
          return [origin + file.slice(join(fixture, "dist").length).replaceAll("\\", "/"), file];
        }),
    );
    const unexpected = [];
    await page.route("**/*", (route) => {
      const file = paths.get(route.request().url());
      if (file) return route.fulfill({ path: file });
      unexpected.push(route.request().url());
      return route.abort();
    });
    await page.goto(`${origin}/index.html`);
    const output = page.locator("output");
    assert.equal(await output.textContent({ timeout: 5000 }), "#7b2cbf");
    assert.equal(
      await output.evaluate((node) => getComputedStyle(node).color),
      "rgb(123, 44, 191)",
    );
    assert.deepEqual(unexpected, []);
    return browser.version();
  } finally {
    await browser.close();
  }
}

export async function reviewPackages({ browser = false } = {}) {
  const packages = auditPackages();
  const temp = realpathSync(tmpdir());
  assert.ok(!`${temp}${sep}`.startsWith(root), "Use a temporary directory outside the workspace");
  using scratch = mkdtempDisposableSync(join(temp, "package-review-"));
  const { tarball, receipt } = pack(
    scratch.path,
    packages.find((row) => row.name === candidate).version,
  );
  const { fixture, installed } = install(scratch.path, tarball);
  const { output } = await build({
    root: fixture,
    configFile: false,
    publicDir: false,
    logLevel: "error",
    build: {
      cssMinify: false,
      rolldownOptions: {
        input: { main: join(fixture, "index.html"), unused: join(fixture, "unused.js") },
      },
    },
  });
  const chunks = output.filter((item) => item.type === "chunk");
  const modules = chunks.flatMap((item) => Object.keys(item.modules));
  assert.ok(modules.some((id) => id.endsWith("/design-tokens/dist/generated.js")));
  assert.ok(
    modules.every((id) => !id.includes(root)),
    "Workspace source escaped into the fixture",
  );
  const unused = chunks.find((item) => item.name === "unused");
  assert.ok(
    unused && !unused.code.includes("#7b2cbf") && !unused.imports.length,
    "Unused tokens retained",
  );
  const css = output.find((item) => item.fileName.endsWith(".css"));
  assert.ok(css && read(join(fixture, "dist/index.html")).includes(css.fileName));
  const declarations = read(join(source, "src/generated.css")).match(/--eh-.+;/gu);
  for (const declaration of declarations) assert.ok(css.source.includes(declaration), declaration);
  return {
    packages,
    tarball: receipt,
    installed,
    cssProperties: declarations.length,
    toolchain: {
      node: process.version,
      npm: run(fixture, "npm", ["--version"]).trim(),
      vite: require("vite/package.json").version,
      typescript: require("typescript/package.json").version,
      react: require("react/package.json").version,
    },
    chromium: browser ? await browserCheck(fixture) : null,
  };
}

if (import.meta.main) {
  const { values } = parseArgs({ options: { browser: { type: "boolean" } } });
  process.stdout.write(`${JSON.stringify(await reviewPackages(values), null, 2)}\n`);
}
