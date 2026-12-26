import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

import { localPlan } from "../infra/cloudflare/plan.mjs";
import { EXCLUDED_MARKERS, qualifyArtifact } from "../tests/store-qualification/artifacts.mts";
import { inspectPublicArtifact } from "../tests/store-qualification/public-rendering.mjs";
import { inspectStaticResponses } from "../tests/store-qualification/static-serving.mjs";
import { buildPublicSite } from "./build-public-site.mts";
import { sameSmokeSource, smokeSourceIdentity } from "./build-smoke.mts";
import { loadCatalog } from "./store-catalog.mts";

const root = fileURLToPath(new URL("../", import.meta.url));
const hash = (bytes) => createHash("sha256").update(bytes).digest("hex");
const version = "4.177.0";

export function requireRehearsal(catalog, args, preview) {
  const { values } = parseArgs({ args, options: { target: { type: "string", multiple: true } } });
  assert.deepEqual(values.target, ["local"], "Exactly one --target local is required");
  assert.notEqual(preview, "true", "Isolated preview builds are forbidden");
  assert.equal(catalog.checkoutRoutes.length, 0, "Withdraw routes for this rehearsal");
  assert.ok(
    !catalog.entries.some((e) => e.kind === "product" && e.purchase.state === "live"),
    "Only non-purchasable products are supported",
  );
}

async function exercise(temporary, artifact, report) {
  const local = createRequire(path.join(root, ".cache/host-runtime/package.json"));
  assert.equal(local("wrangler/package.json").version, version, "Unexpected Wrangler version");
  process.env.WRANGLER_SEND_METRICS = "false";
  const { unstable_dev: start } = local("wrangler");
  const original = process.cwd();
  let server;
  try {
    // Do not discover developer .env, .dev.vars or config files in the source workspace.
    process.chdir(temporary);
    server = await start("./index.mjs", {
      config: "./wrangler.json",
      local: true,
      port: 0,
      persist: false,
      logLevel: "error",
      experimental: { disableDevRegistry: true, watch: false, forceLocal: true },
    });
    assert.equal(server.address, "127.0.0.1");
    return await inspectStaticResponses(artifact, report, `http://127.0.0.1:${server.port}`);
  } finally {
    process.chdir(original);
    await server?.stop();
  }
}

async function main() {
  const destination = path.join(root, "test-results/store-qualification/host");
  await mkdir(destination, { recursive: true });
  const receipt = path.join(destination, "local.json");
  const report = { result: "fail", target: "local", publication: false, wrangler: version };
  const temporary = await mkdtemp(path.join(tmpdir(), "egohygiene-host-"));
  try {
    requireRehearsal(await loadCatalog(), process.argv.slice(2), process.env.VITE_STORE_PREVIEW);
    report.source = await smokeSourceIdentity(root);
    // Explicit output forces the existing builder to reject preview mode, even from .env.
    await buildPublicSite(["--outDir", "dist"]);
    const artifact = path.join(root, "apps/egohygiene.io/dist");
    const raw = await inspectPublicArtifact(artifact);
    for (const { source, marker } of EXCLUDED_MARKERS)
      assert.ok(
        (await readFile(path.join(root, source), "utf8")).includes(marker),
        "Stale exclusion",
      );
    const { files, findings } = await qualifyArtifact(artifact, {
      publicImageSource: path.join(
        root,
        "apps/egohygiene.io/public/store/heartburst/heartburst-light.webp",
      ),
    });
    report.findings = findings;
    assert.ok(
      findings.every((item) => item.rule === "size-budget"),
      "Non-budget findings: stop before serving",
    );
    const { routes, config } = localPlan(raw.pages, files);
    const worker = await readFile(path.join(root, "infra/cloudflare/worker.mjs"), "utf8");
    const entry = `${worker}\nexport default createSite(${JSON.stringify(routes)});\n`;
    report.site = {
      pages: raw.pages.length,
      files: files.length,
      maxBytes: Math.max(...files.map((f) => f.bytes)),
      publicInputSha256: raw.publicInputSha256,
      artifactSha256: hash(JSON.stringify(files.map((f) => [f.path, f.sha256]))),
      configSha256: hash(JSON.stringify(config)),
      workerSha256: hash(entry),
    };
    // Copy only the exact bytes inspected, never the repo, staging data or dist-preview.
    const staged = path.join(temporary, "public");
    for (const file of files) {
      const bytes = await readFile(path.join(artifact, file.path));
      assert.equal(hash(bytes), file.sha256, "Changed during staging");
      const target = path.join(staged, file.path);
      await mkdir(path.dirname(target), { recursive: true });
      await writeFile(target, bytes, { flag: "wx" });
    }
    await writeFile(path.join(temporary, "index.mjs"), entry);
    await writeFile(path.join(temporary, "wrangler.json"), JSON.stringify(config));
    const http = await exercise(temporary, staged, raw);
    report.http = { result: http.result, requests: http.requestCount };
    assert.ok(sameSmokeSource(report.source, await smokeSourceIdentity(root)), "Source changed");
    assert.equal(findings.length, 0, "HTTP passed; strict artifact findings remain");
    report.result = "pass";
  } catch (error) {
    report.failure = error.message;
    process.exitCode = 1;
  } finally {
    await rm(temporary, { recursive: true, force: true });
    const output = `${JSON.stringify(report, null, 2)}\n`;
    await writeFile(receipt, output);
    process.stdout.write(output);
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url))
  await main();
