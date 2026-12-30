import { act, render } from "@testing-library/react";
import { Suspense } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { isIntelligencePath } from "../content/intelligence-routes";
import { listPublicPages, renderPublicPage, routes } from "../entry-server";
import { App } from "./App";
import { mountBrowserApp } from "./browser";
import { AppProviders } from "./providers";
import { prerenderedPathAttribute } from "./rendering";
import { initialRoutes } from "./router";

let mounted: Awaited<ReturnType<typeof mountBrowserApp>> | undefined;

beforeEach(() => {
  vi.spyOn(window, "scrollTo").mockImplementation(() => undefined);
  Element.prototype.scrollIntoView = vi.fn();
  window.localStorage.clear();
  window.sessionStorage.clear();
  window.history.replaceState({}, "", "/");
});

afterEach(async () => {
  if (mounted) {
    await act(async () => mounted?.root.unmount());
    mounted.router.dispose();
    mounted = undefined;
  }
  document.body.replaceChildren();
  vi.restoreAllMocks();
});

async function hydrate(path: string, browserPath = path) {
  const rendered = await renderPublicPage(path);
  const element = document.createElement("div");
  element.id = "root";
  element.setAttribute(prerenderedPathAttribute, path);
  element.innerHTML = rendered.markup;
  document.body.append(element);
  const main = element.querySelector("main");
  window.history.replaceState({}, "", browserPath);
  const onRecoverableError = vi.fn();
  const consoleError = vi.spyOn(console, "error").mockImplementation(() => undefined);
  await act(async () => {
    mounted = await mountBrowserApp(element, { onRecoverableError });
  });
  expect(onRecoverableError).not.toHaveBeenCalled();
  expect(consoleError).not.toHaveBeenCalled();
  return { element, main, rendered };
}

describe("public rendering and browser adapter (simulated DOM)", () => {
  it("keeps the static tree synchronous and only loads dashboard views for their own routes", async () => {
    const lazy = (tree: typeof routes) =>
      tree[0]?.children?.find((route) => route.id === "intelligence:dashboard")?.lazy;
    expect(lazy(routes)).toBeUndefined();
    expect(lazy(await initialRoutes("/store"))).toBeTypeOf("function");
    expect(lazy(await initialRoutes("/intelligence/dashboard/"))).toBeUndefined();
    expect(lazy(await initialRoutes("/dashboard"))).toBeUndefined();
  });
  const pages = listPublicPages();
  it("keeps every approved current destination in the render inventory", () => {
    expect(pages).toHaveLength(46);
    expect(pages.filter((page) => page.indexable)).toHaveLength(10);
  });

  it.each(pages)("renders $pathname as meaningful HTML with its metadata", async (page) => {
    const rendered = await renderPublicPage(page.pathname);
    expect(rendered.status, page.pathname).toBe(200);
    expect(rendered.metadata, page.pathname).toEqual(page.metadata);
    const fragment = document.createElement("template");
    fragment.innerHTML = rendered.markup;
    expect(fragment.content.querySelectorAll("main h1"), page.pathname).toHaveLength(1);
    expect(
      fragment.content.querySelector("main")?.textContent?.trim().length,
      page.pathname,
    ).toBeGreaterThan(40);
    expect(rendered.markup).not.toMatch(/<!--\$(?:!|\?)-->/);
    expect(rendered.markup).not.toContain("Buy now");
  });

  it("rejects a publication path whose route would fall through to missing-page UI", async () => {
    const gateway = routes[0]!.children!.find((route) => route.id === "ecosystem-product")!;
    const originalPath = gateway.path;
    try {
      gateway.path = "disconnected/:product";
      expect(() => listPublicPages()).toThrow("does not resolve to its declared page");
      await expect(renderPublicPage("/mindgarden")).rejects.toThrow(
        "does not resolve to its declared page",
      );
    } finally {
      gateway.path = originalPath!;
    }
  });

  it("fails known-route rendering instead of emitting an exception or Suspense fallback", async () => {
    const home = routes[0]!.children!.find((route) => route.id === "page:home")!;
    const original = home.element;
    function BrokenPage(): never {
      throw new Error("Synthetic rendering failure");
    }
    function PendingPage(): never {
      throw new Promise(() => undefined);
    }
    try {
      home.element = <BrokenPage />;
      await expect(renderPublicPage("/")).rejects.toThrow("Synthetic rendering failure");
      home.element = (
        <Suspense fallback={<main>Loading</main>}>
          <PendingPage />
        </Suspense>
      );
      await expect(renderPublicPage("/")).rejects.toThrow("unresolved rendering boundary");
      home.element = original;
      home.loader = () => null;
      await expect(renderPublicPage("/")).rejects.toThrow("asynchronous rendering review");
    } finally {
      home.element = original;
      delete home.loader;
    }
  });

  it("removes a stale canonical when the outer application boundary catches an error", () => {
    const link = document.createElement("link");
    link.rel = "canonical";
    link.href = "https://egohygiene.io/";
    document.head.append(link);
    vi.spyOn(console, "error").mockImplementation(() => undefined);
    function BrokenChild(): never {
      throw new Error("Synthetic client failure");
    }
    const result = render(
      <AppProviders>
        <App>
          <BrokenChild />
        </App>
      </AppProviders>,
    );
    expect(result.getByRole("alert")).toBeInTheDocument();
    expect(document.querySelector('link[rel="canonical"]')).toBeNull();
    expect(document.querySelector('meta[name="robots"]')).toHaveAttribute(
      "content",
      "noindex,follow",
    );
    result.unmount();
    link.remove();
  });

  it.each([
    "/store/designs/missing",
    "/store/products/missing",
    "/store/collections/missing",
    "/store/incompris/artists/missing",
    "/missing",
    "/missing/nested",
  ])("renders %s as a missing page without a home canonical", async (path) => {
    const rendered = await renderPublicPage(path);
    expect(rendered.status).toBe(404);
    expect(rendered.metadata.robots).toBe("noindex,follow");
    expect(rendered.metadata.canonical).toBeUndefined();
    expect(rendered.markup).toContain("<main");
  });

  it.each([
    "/",
    "/help",
    "/store/designs/heartburst",
    "/store/products/signal-heart-hoodie",
    "/store/collections/static-bloom-collection",
  ])("hydrates %s without replacing its rendered content or IDs", async (path) => {
    window.localStorage.setItem("egohygiene-theme", "high-contrast");
    const result = await hydrate(path);
    expect(mounted?.hydrated).toBe(true);
    expect(result.element.querySelector("main")).toBe(result.main);
    expect(document.documentElement.dataset["theme"]).toBe("high-contrast");
    expect(document.title).toBe(result.rendered.metadata.title);
    expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute(
      "href",
      `https://egohygiene.io${path}`,
    );
  });

  it.each(pages.filter(({ pathname }) => isIntelligencePath(pathname)))(
    "keeps the published Intelligence head after hydrating $pathname",
    async ({ pathname, metadata }) => {
      await hydrate(pathname);
      expect(document.title).toBe(metadata.title);
      for (const key of ["title", "description"] as const) {
        for (const selector of [`meta[property="og:${key}"]`, `meta[name="twitter:${key}"]`]) {
          expect(document.querySelector(selector)).toHaveAttribute("content", metadata[key]);
        }
      }
      expect(document.querySelector('meta[name="description"]')).toHaveAttribute(
        "content",
        metadata.description,
      );
      expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute(
        "href",
        metadata.canonical,
      );
    },
  );

  it("hydrates ecosystem links before restoring the explicit language query", async () => {
    const result = await hydrate("/ecosystem", "/ecosystem?lang=en");
    expect(mounted?.hydrated).toBe(true);
    expect(result.element.querySelector("main")).toBe(result.main);
    const links = [...result.element.querySelectorAll("main h2 a")];
    expect(links).toHaveLength(7);
    for (const link of links) {
      expect(new URL(link.getAttribute("href")!, window.location.origin).search).toBe("?lang=en");
    }
    expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute(
      "href",
      "https://egohygiene.io/ecosystem",
    );
  });

  it("hydrates the unfiltered catalog then restores query and language without rewriting the URL", async () => {
    const result = await hydrate("/store/catalog", "/store/catalog?q=heartburst&lang=en#catalog");
    expect(mounted?.hydrated).toBe(true);
    expect(result.element.querySelector("main")).toBe(result.main);
    expect(result.element.querySelector('input[type="search"]')).toHaveValue("heartburst");
    expect(window.location.search).toBe("?q=heartburst&lang=en");
    expect(window.location.hash).toBe("#catalog");
    expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute(
      "href",
      "https://egohygiene.io/store/catalog",
    );
  });

  it("hydrates artist content before restoring the song filter", async () => {
    const path = "/store/incompris/artists/play";
    const result = await hydrate(path, `${path}?view=songs&q=signal&lang=en`);
    expect(mounted?.hydrated).toBe(true);
    expect(result.element.querySelector("main")).toBe(result.main);
    expect(result.element.querySelector('input[type="search"]')).toHaveValue("signal");
    expect(window.location.search).toBe("?view=songs&q=signal&lang=en");
  });

  it("defers legacy catalog forwarding until after matching store hydration", async () => {
    await hydrate("/store", "/store?q=heartburst&lang=en#catalog");
    expect(mounted?.hydrated).toBe(true);
    expect(mounted?.router.state.location.pathname).toBe("/store/catalog");
    expect(window.location.search).toBe("?q=heartburst&lang=en");
    expect(window.location.hash).toBe("#catalog");
  });

  it("uses a fresh client render when a host serves home HTML for an unknown path", async () => {
    const result = await hydrate("/", "/missing/nested");
    expect(mounted?.hydrated).toBe(false);
    expect(result.element.querySelector("main")).not.toBe(result.main);
    expect(document.querySelector('meta[name="robots"]')).toHaveAttribute(
      "content",
      "noindex,follow",
    );
    expect(document.querySelector('link[rel="canonical"]')).toBeNull();
  });

  it("uses a fresh client render for an empty development shell", async () => {
    const element = document.createElement("div");
    document.body.append(element);
    await act(async () => {
      mounted = await mountBrowserApp(element);
    });
    expect(mounted?.hydrated).toBe(false);
    expect(element.querySelector("main h1")).not.toBeNull();
  });
});

it("explains analytics choices and the dated measurement boundary without running scripts", async () => {
  const article = document.createElement("div");
  article.innerHTML = (await renderPublicPage("/privacy")).markup;
  expect(article.querySelector("#choices")?.nextElementSibling?.textContent).toContain(
    "analytics are off",
  );
  expect(article.querySelector("#sustainability")?.nextElementSibling?.textContent).toContain(
    "30 December 2026",
  );
  expect(article.textContent).toContain("cannot estimate a carbon footprint");
  expect(article.querySelector('a[href*="storefront-transfer-185.md"]')).toBeTruthy();
  expect(article.querySelector("script,iframe,pixel")).toBeNull();
});
