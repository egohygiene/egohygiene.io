import type { Locator, Page } from "@playwright/test";
import { expect, test } from "@playwright/test";

function card(page: Page, title: string): Locator {
  return page.getByRole("article").filter({
    has: page.getByRole("heading", { name: title, exact: true }),
  });
}

async function expectNoHorizontalOverflow(page: Page): Promise<void> {
  const dimensions = await page.evaluate(() => ({
    content: document.documentElement.scrollWidth,
    viewport: document.documentElement.clientWidth,
  }));
  expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport + 1);
}

test.beforeEach(async ({ context }) => {
  await context.route("**/*", async (route) => {
    const url = new URL(route.request().url());
    if (url.origin === "http://127.0.0.1:4173") await route.continue();
    else await route.abort("blockedbyclient");
  });
});

const layoutSamples = [
  { width: 320, path: "/" },
  { width: 390, path: "/ecosystem" },
  { width: 639, path: "/store" },
  { width: 640, path: "/store/incompris" },
  { width: 641, path: "/store/incompris/artists/play" },
  { width: 895, path: "/store/catalog" },
  { width: 896, path: "/store/products/signal-heart-hoodie" },
  { width: 897, path: "/store/designs/heartburst" },
  { width: 1024, path: "/store/incompris" },
  { width: 1440, path: "/" },
  { width: 1920, path: "/ecosystem" },
  { width: 2560, path: "/store" },
] as const;

for (const { width, path } of layoutSamples) {
  test(`production ${path} keeps content within ${width}px`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(path);
    await expect(page.getByRole("main").getByRole("heading", { level: 1 })).toBeVisible();
    await expectNoHorizontalOverflow(page);
    if ([320, 896, 897, 2560].includes(width)) {
      await testInfo.attach("responsive-render", {
        body: await page.screenshot({ fullPage: true }),
        contentType: "image/png",
      });
    }
  });
}

test("missing artwork preserves a usable card, design page and dismissible viewer", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  let releaseScripts = () => {};
  const scriptsReady = new Promise<void>((resolve) => {
    releaseScripts = resolve;
  });
  await page.route("**/assets/*.js", async (route) => {
    await scriptsReady;
    await route.fallback();
  });
  await page.route("**/store/heartburst/heartburst-light.webp", (route) => route.abort("failed"));
  const design = card(page, "heartburst");
  try {
    await page.goto("/store/incompris", { waitUntil: "commit" });
    const image = design.locator("img");
    await image.evaluate((element) => element.scrollIntoView());
    await expect
      .poll(() =>
        image.evaluate((element: HTMLImageElement) => ({
          complete: element.complete,
          width: element.naturalWidth,
        })),
      )
      .toEqual({ complete: true, width: 0 });
  } finally {
    releaseScripts();
  }
  await expect(design.getByRole("img", { name: "Artwork preview unavailable" })).toBeVisible();
  await expect(design).toContainText("Design preview");
  await design.getByRole("link").click();
  await expect(page).toHaveURL("/store/designs/heartburst");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("heartburst");
  const opener = page.getByRole("button", { name: "View artwork: heartburst", exact: true });
  await expect(opener.getByRole("img", { name: "Artwork preview unavailable" })).toBeVisible();
  await opener.click();
  const viewer = page.getByRole("dialog", { name: "heartburst", exact: true });
  await expect(viewer.getByRole("img", { name: "Artwork preview unavailable" })).toBeVisible();
  await viewer.getByRole("button", { name: "Close artwork viewer" }).click();
  await expect(viewer).toHaveCount(0);
  await expect(opener).toBeFocused();
  await expect(
    page.getByText("This design has room to grow. No objects are connected yet."),
  ).toBeVisible();
  await expect(page.getByRole("link", { name: /buy|checkout|purchase|order now/i })).toHaveCount(0);
  await expect(page.getByRole("button", { name: /buy|checkout|purchase|order now/i })).toHaveCount(
    0,
  );
  await page.goBack();
  await expect(design.getByRole("img", { name: "Artwork preview unavailable" })).toBeVisible();
  expect(errors).toEqual([]);
});

test("filtered catalog history survives a canonical product reload, Back and Forward", async ({
  page,
}) => {
  const catalogPath = "/store/catalog?source=soundcloud&q=static&view=product&story=connected";
  const productPath = "/store/products/static-bloom-mug";
  await page.goto(catalogPath);
  await expect(page.getByRole("searchbox", { name: "Search the store" })).toHaveValue("static");
  await expect(card(page, "Static Bloom Mug").getByRole("link")).toHaveAttribute(
    "href",
    productPath,
  );
  await card(page, "Static Bloom Mug").getByRole("link").click();
  await page.reload();
  await expect(page).toHaveURL(productPath);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Static Bloom Mug");
  await expect(page.getByText("Preview — not for sale yet", { exact: true })).toBeVisible();
  await page.goBack();
  await expect(page).toHaveURL(catalogPath);
  await expect(page.getByRole("searchbox", { name: "Search the store" })).toHaveValue("static");
  await expect(page.getByRole("button", { name: "Objects", exact: true })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await expect(page.getByRole("combobox", { name: "Browse by story" })).toHaveValue("connected");
  await expect(
    page.getByRole("region", { name: "Find your frequency." }).getByRole("article"),
  ).toHaveCount(1);
  await page.goForward();
  await expect(page).toHaveURL(productPath);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Static Bloom Mug");
  await expect(page.getByText("Preview — not for sale yet", { exact: true })).toBeVisible();
});

test("unknown nested routes and isolated preview routes recover in the normal build", async ({
  page,
}) => {
  for (const path of [
    "/store/not-a-collection/nothing-here",
    "/store/preview/artists/demo-artist",
    "/store/preview/fourthwall",
  ]) {
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Page not found");
    await expect(page.getByRole("heading", { name: "Demo artist", exact: true })).toHaveCount(0);
    await page.getByRole("link", { name: "Return home", exact: true }).click();
    await expect(page).toHaveURL("/");
  }
});

test.describe("tablet touch journey", () => {
  test.use({ viewport: { width: 820, height: 1180 }, isMobile: true, hasTouch: true });

  test("the shop hierarchy and canonical artwork remain usable with touch", async ({ page }) => {
    await page.goto("/store");
    await page.getByRole("link", { name: "Explore Incompris", exact: true }).tap();
    await page
      .getByRole("link")
      .filter({ has: page.getByRole("heading", { name: ".play()", exact: true }) })
      .tap();
    await page.getByRole("link", { name: "Shop by song", exact: true }).tap();
    await expect(page).toHaveURL("/store/incompris/artists/play?view=songs");
    await expect(
      page.getByRole("heading", { name: "The first song collection is on its way." }),
    ).toBeVisible();
    await expectNoHorizontalOverflow(page);
    await page.getByRole("link", { name: "Back to Incompris", exact: true }).tap();
    await page.getByRole("link", { name: "Catalog preview", exact: true }).tap();
    await page.getByRole("searchbox", { name: "Search the store" }).fill("static bloom");
    await page.getByRole("button", { name: "Objects", exact: true }).tap();
    await card(page, "Static Bloom Mug").getByRole("link").tap();
    await expect(page).toHaveURL("/store/products/static-bloom-mug");
    await expect(page.getByText("Preview — not for sale yet", { exact: true })).toBeVisible();
    await expectNoHorizontalOverflow(page);
    await page.getByRole("button", { name: "View artwork: Static Bloom Mug", exact: true }).tap();
    const viewer = page.getByRole("dialog", { name: "Static Bloom Mug", exact: true });
    await expect(viewer).toBeVisible();
    await expectNoHorizontalOverflow(page);
    await viewer.getByRole("button", { name: "Close artwork viewer" }).tap();
    await expect(viewer).toHaveCount(0);
    await page.goBack();
    await expect(page.getByRole("searchbox", { name: "Search the store" })).toHaveValue(
      "static bloom",
    );
  });
});

// #52: separate observed direct-entry costs from the entire static export.
// A fresh context per route avoids mixing client-side navigation with document loads.
for (const path of [
  "/store",
  "/store/incompris/artists/play?view=songs&source=soundcloud",
  "/store/products/signal-heart-hoodie",
]) {
  test(`direct storefront entry and browser resource costs: ${path}`, async ({
    page,
  }, testInfo) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page).toHaveURL(path);
    await expect(page.getByRole("main").getByRole("heading", { level: 1 })).toBeVisible();
    if (path.includes("source=soundcloud")) {
      await expect(page.getByRole("link", { name: "Shop by song", exact: true })).toHaveAttribute(
        "aria-current",
        "page",
      );
      await expect(
        page.getByRole("heading", { name: "The first song collection is on its way." }),
      ).toBeVisible();
    }
    if (path.includes("/products/")) {
      await expect(page.locator(".store-purchase-status")).toHaveText("Preview — not for sale yet");
    }
    const resources = await page.evaluate(async () => {
      await document.fonts.ready;
      const timings = [
        ...performance.getEntriesByType("navigation"),
        ...performance.getEntriesByType("resource"),
      ] as PerformanceResourceTiming[];
      return timings
        .filter((entry) => new URL(entry.name).origin === location.origin)
        .map((entry) => ({
          path: new URL(entry.name).pathname,
          type: entry.initiatorType,
          durationMs: entry.duration,
          encodedBytes: entry.encodedBodySize,
          decodedBytes: entry.decodedBodySize,
          transferBytes: entry.transferSize,
        }));
    });
    expect(resources.some((entry) => entry.type === "navigation")).toBe(true);
    expect(resources.some((entry) => entry.path.endsWith(".js"))).toBe(true);
    expect(resources.some((entry) => entry.path.endsWith(".css"))).toBe(true);
    expect(errors).toEqual([]);
    await testInfo.attach("storefront-resource-timing", {
      body: JSON.stringify({
        path,
        scope:
          "Local preview through document load and font readiness. Browser timing fields can be zero or unavailable. No deployed compression, cache or aggregate budget claim.",
        resources,
      }),
      contentType: "application/json",
    });
  });
}

for (const [width, deviceScaleFactor, pixels] of [
  [390, 1, 192],
  [390, 2, 192],
  [390, 3, 512],
  [1280, 1, 512],
] as const) {
  test.describe(`shop identity at ${width}px and ${deviceScaleFactor}x`, () => {
    test.use({ viewport: { width, height: 844 }, deviceScaleFactor });
    test("loads a suitable image without an extra oversized mobile request", async ({
      page,
    }, testInfo) => {
      const requests: string[] = [];
      page.on("request", (request) => requests.push(new URL(request.url()).pathname));
      await page.goto("/store");
      const logo = page.locator(".storefront-identity img");
      await expect(logo).toBeVisible();
      await logo.evaluate((img: HTMLImageElement) => img.decode());
      const selected = await logo.evaluate(
        (img: HTMLImageElement) => new URL(img.currentSrc).pathname,
      );
      expect(selected).toBe(`/icons/icon-${pixels}x${pixels}.png`);
      if (pixels === 192) expect(requests).not.toContain("/icons/icon-512x512.png");
      await expectNoHorizontalOverflow(page);
      await testInfo.attach("shop-identity", {
        body: JSON.stringify({ selected, requests }),
        contentType: "application/json",
      });
    });
  });
}
