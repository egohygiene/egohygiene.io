import assert from "node:assert/strict";
import { intelligenceEndpointRoutes } from "../../apps/egohygiene.io/src/content/intelligence-routes.ts";

// Preserve both URL conventions and bind the configuration to the built HTML, not a second catalog.
export function localPlan(pages, files) {
  assert.ok(files.length <= 20_000, "Too many files for Workers Free");
  const used = new Set(["/healthz", "/404.html"]);
  const reserve = (path) => {
    assert.match(path, /^\/(?!\/)[A-Za-z0-9._/-]*$/);
    assert.ok(!used.has(path), `Duplicate or reserved hosting path: ${path}`);
    used.add(path);
  };
  const routes = { pages: [], redirects: [], assets: [] };
  for (const { path, bytes } of files) {
    assert.ok(bytes <= 25 * 1024 * 1024, "Static asset exceeds 25 MiB");
    assert.ok(!path.split("/").some((part) => !part || part.startsWith(".")), "Invalid asset path");
    if (path.endsWith(".html")) continue;
    assert.doesNotMatch(path, /^(?:_headers|_redirects|_worker\.js|_routes\.json)$/i);
    reserve(`/${path}`);
    routes.assets.push(`/${path}`);
  }
  for (const { pathname, file } of pages) {
    reserve(pathname);
    routes.pages.push([pathname, `/${file}`]);
    const aliases = [`/${file}`];
    if (pathname !== "/") {
      aliases.push(pathname.endsWith("/") ? pathname.slice(0, -1) : `${pathname}/`);
      const entry = intelligenceEndpointRoutes.find((row) => row.path === pathname);
      for (const alias of entry?.aliases ?? []) aliases.push(alias, alias.slice(0, -1));
    }
    for (const alias of aliases) {
      reserve(alias);
      routes.redirects.push([alias, pathname]);
    }
  }
  return {
    routes,
    config: {
      name: "egohygiene-local-rehearsal",
      compatibility_date: "2026-12-01",
      main: "./index.mjs",
      workers_dev: false,
      preview_urls: false,
      send_metrics: false,
      assets: {
        directory: "./public",
        binding: "ASSETS",
        html_handling: "none",
        not_found_handling: "none",
        run_worker_first: true,
      },
    },
  };
}
