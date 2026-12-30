import { copyFile, mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build } from "vite";

const root = fileURLToPath(new URL("../tests/knowledge-review/", import.meta.url));
export async function renderReview() {
  const outDir = await mkdtemp(join(tmpdir(), "knowledge-ssr-"));
  try {
    await build({
      root,
      configFile: false,
      publicDir: false,
      logLevel: "error",
      ssr: { noExternal: true },
      build: {
        ssr: join(root, "pages.tsx"),
        outDir,
        rolldownOptions: { output: { entryFileNames: "review.mjs" } },
      },
    });
    const { documents } = await import(pathToFileURL(join(outDir, "review.mjs")).href);
    return documents();
  } finally {
    await rm(outDir, { force: true, recursive: true });
  }
}
export async function buildReview() {
  const files = await renderReview();
  const base = fileURLToPath(new URL("../test-results/", import.meta.url));
  await mkdir(base, { recursive: true });
  const dir = await mkdtemp(join(base, "knowledge-"));
  for (const [file, content] of files) {
    if (!/^(?:[a-z0-9-]+\/)+index\.html$/u.test(file)) throw new Error("Unsafe knowledge path");
    const output = join(dir, file);
    await mkdir(dirname(output), { recursive: true });
    await writeFile(output, content, { flag: "wx" });
  }
  await copyFile(join(root, "review.css"), join(dir, "review.css"));
  return dir;
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url))
  console.log(await buildReview());
