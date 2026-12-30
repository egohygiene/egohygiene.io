import { createHash } from "node:crypto";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { parseArgs } from "node:util";

import { build, loadEnv, mergeConfig } from "vite";

import { createWebsiteConfig } from "../apps/egohygiene.io/vite.config.ts";
import { type PublicRenderer, stageSiteBuild, writePublicSite } from "./public-site-output.mts";
import {
  loadOrganizationIntelligence,
  type OrganizationIntelligenceSnapshot,
} from "./vite-organization-intelligence.mts";
import { loadPublicStoreSnapshot, type PublicStoreCatalogSnapshot } from "./vite-store-catalog.mts";

const appRoot = fileURLToPath(new URL("../apps/egohygiene.io/", import.meta.url));

export async function buildPublicSite(arguments_: string[] = []) {
  const { values } = parseArgs({
    args: arguments_,
    options: {
      outDir: { type: "string" },
      mode: { type: "string", default: "production" },
      costReport: { type: "boolean", default: false },
    },
  });
  const mode = values.mode!;
  const preview =
    (process.env["VITE_STORE_PREVIEW"] ?? loadEnv(mode, appRoot, "VITE_")["VITE_STORE_PREVIEW"]) ===
    "true";
  const expectedDirectory = preview ? "dist-preview" : "dist";
  const outDir = values.outDir ?? expectedDirectory;
  // These two supported artifacts stay isolated, including failed-build cleanup.
  if (outDir !== expectedDirectory)
    throw new Error(
      `This ${preview ? "isolated preview" : "normal"} build requires --outDir ${expectedDirectory}.`,
    );
  if (preview && values.costReport)
    throw new Error("Cost reports require the normal public build.");
  // Host-only diagnostics stay outside the bounded Docker build context.
  const costTools = values.costReport ? await import("./public-cost-report.mts") : undefined;
  const probe = costTools?.createPublicCostProbe();
  await stageSiteBuild(
    appRoot,
    expectedDirectory,
    async (outputDirectory) => {
      const configuration = (
        snapshot: PublicStoreCatalogSnapshot,
        intelligence?: OrganizationIntelligenceSnapshot,
      ) =>
        mergeConfig(
          createWebsiteConfig({ snapshot }, intelligence ? { snapshot: intelligence } : {}),
          {
            configFile: false,
            root: appRoot,
            mode,
            build: { outDir: outputDirectory, emptyOutDir: true },
          },
        );

      if (preview) {
        await build(configuration(await loadPublicStoreSnapshot()));
        return;
      }

      const temporaryDirectory = await mkdtemp(join(tmpdir(), "egohygiene-render-"));
      try {
        const snapshot = await loadPublicStoreSnapshot();
        const intelligence = await loadOrganizationIntelligence();

        await build(
          mergeConfig(configuration(snapshot, intelligence), {
            plugins: probe ? [probe.plugin] : [],
            build: { manifest: true },
          }),
        );
        await build(
          mergeConfig(configuration(snapshot, intelligence), {
            publicDir: false,
            ssr: { noExternal: true },
            build: {
              outDir: temporaryDirectory,
              ssr: join(appRoot, "src/entry-server.tsx"),
              sourcemap: false,
              minify: false,
              rolldownOptions: { output: { entryFileNames: "entry-server.mjs" } },
            },
          }),
        );
        const renderer = (await import(
          pathToFileURL(join(temporaryDirectory, "entry-server.mjs")).href
        )) as PublicRenderer;
        const publicInputDigest = createHash("sha256")
          .update(JSON.stringify({ store: snapshot.digest, intelligence: intelligence.digest }))
          .digest("hex");
        const manifest = JSON.parse(
          await readFile(join(outputDirectory, ".vite/manifest.json"), "utf8"),
        );
        const styles: string[] = manifest["src/features/intelligence/views.ts"]?.css ?? [];
        if (!styles.length) throw new Error("Missing static Intelligence styles");
        await rm(join(outputDirectory, ".vite/manifest.json"));
        const result = await writePublicSite(outputDirectory, renderer, publicInputDigest, styles);
        console.log(
          `Public rendering: ${result.pages} pages, ${result.sitemapEntries} sitemap entries and a noindex 404 artifact.`,
        );
      } finally {
        await rm(temporaryDirectory, { recursive: true, force: true });
      }
    },
    async (outputDirectory) => {
      if (probe && costTools) {
        const report = await costTools.writePublicCostReport(
          outputDirectory,
          probe.chunks,
          probe.styles,
        );
        // Reporting never turns the strict artifact gate into a successful command.
        if (report.findings.length) process.exitCode = 1;
      }
    },
  );
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await buildPublicSite(process.argv.slice(2));
}
