function siteResponse(path, asset, head, missing) {
  const headers = new Headers(asset.headers);
  if (missing) headers.set("Cache-Control", "no-store");
  if (path === "/CNAME") headers.set("Content-Type", "text/plain; charset=utf-8");
  if (path === "/site.webmanifest") headers.set("Content-Type", "application/manifest+json");
  return new Response(head ? null : asset.body, { status: missing ? 404 : 200, headers });
}

function isAssetPath(path) {
  return (
    /^\/(assets|fonts|icons)(\/|$)/.test(path) || (/\.[^/]+$/.test(path) && !path.endsWith(".html"))
  );
}

// The host receives only prevalidated public paths. It has no account or order bindings.
export function createSite({ pages, redirects, assets }) {
  const documents = new Map(pages);
  const aliases = new Map(redirects);
  const files = new Set(assets);

  async function serve(url, method, text, storage) {
    const path = url.pathname;
    const head = method === "HEAD";
    const document = documents.get(path);
    const missing = !document && !files.has(path);
    if (missing && isAssetPath(path)) {
      return text(404, "Not found");
    }

    // Resolve only known paths. Never fetch the incoming origin or fall back to the SPA.
    url.pathname = missing ? "/404.html" : (document ?? path);
    url.search = "";
    const asset = await storage.fetch(new Request(url, { method }));
    if (asset.status !== 200) return text(502, "Incomplete site release");
    return siteResponse(path, asset, head, missing);
  }

  return {
    async fetch(request, env) {
      const { method } = request;
      const head = method === "HEAD";
      const text = (status, body, headers) =>
        new Response(head ? null : body, {
          status,
          headers: { "Content-Type": "text/plain; charset=utf-8", ...headers },
        });
      if (method !== "GET" && !head) return text(405, "Method not allowed", { Allow: "GET, HEAD" });
      const url = new URL(request.url);
      const path = url.pathname;
      if (path === "/healthz") return text(200, "ok");
      if (aliases.has(path)) {
        return new Response(null, {
          status: 308,
          headers: { Location: aliases.get(path) + url.search },
        });
      }

      return serve(url, method, text, env.ASSETS);
    },
  };
}
