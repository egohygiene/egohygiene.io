import { mkdtempDisposableSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { build, preview } from "vite";

const directory = mkdtempDisposableSync(join(tmpdir(), "consent-"));
process.once("exit", () => directory.remove());
const config = {
  configFile: false,
  root: import.meta.dirname,
  publicDir: false,
  build: { outDir: directory.path, emptyOutDir: true },
  preview: { host: "127.0.0.1", port: 4337, strictPort: true, cors: false },
};
await build(config);
const server = await preview(config);
server.printUrls();
const close = () => server.httpServer.close();
process.once("SIGINT", close);
process.once("SIGTERM", close);
await new Promise((resolve) => server.httpServer.once("close", resolve));
