import { expect, type Page, test } from "@playwright/test";

test.use({ contextOptions: { reducedMotion: "reduce" }, serviceWorkers: "block" });

test.beforeEach(async ({ context, baseURL }) => {
  const origin = new URL(baseURL ?? "").origin;
  await context.route("**/*", (route) => {
    const request = route.request();
    return request.method() === "GET" && new URL(request.url()).origin === origin
      ? route.continue()
      : route.abort("blockedbyclient");
  });
});

async function checkWidth(page: Page, width: number, height = 800) {
  await page.setViewportSize({ width, height });
  const overflow = await page.evaluate(() => {
    const root = document.documentElement;
    return root.scrollWidth - root.clientWidth;
  });
  expect(overflow, `${page.url()} at ${width}×${height}`).toBeLessThanOrEqual(1);
}

// Exercise both sides and the exact query. A contained map or tab strip can scroll internally.
for (const [path, breaks] of [
  ["/intelligence/", [480, 544, 768, 832, 1152]],
  ["/intelligence/dashboard/", [544, 768]],
  ["/roadmap/", [370, 600, 650, 1050, 1250, 1600]],
  ["/store/incompris", [352, 640, 896, 1040]],
] as const) {
  test(`production reflow across ${path} breakpoints`, async ({ page }) => {
    await page.goto(path);
    await expect(page.getByRole("main").getByRole("heading", { level: 1 })).toBeVisible();
    await page.evaluate(() => document.fonts.ready.then(() => undefined));
    for (const limit of breaks) {
      for (const width of [limit - 1, limit, limit + 1]) await checkWidth(page, width);
    }
    await checkWidth(page, 2560, 1440);
    await checkWidth(page, 320, 256);
  });
}

test("Intelligence keyboard tabs stay reachable through rotation and enlarged text", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto("/intelligence/");
  const timeline = page.getByRole("tab", { name: "Timeline" });
  await expect(timeline).toBeEnabled();
  await timeline.focus();
  await page.keyboard.press("End");
  const sources = page.getByRole("tab", { name: "Coverage & sources" });
  await expect(sources).toBeFocused();
  await expect(sources).toBeInViewport();
  await expect(sources).toHaveAttribute("aria-selected", "true");
  await checkWidth(page, 568, 320);
  await page.keyboard.press("Home");
  await expect(timeline).toBeFocused();
  await expect(timeline).toBeInViewport();
  await page.keyboard.press("ArrowRight");
  const query = page.locator("#repository-roster-query");
  await query.fill("egohygiene.io");
  await expect(page).toHaveURL(/roster_q=egohygiene.io/);
  await checkWidth(page, 320, 568);
  await expect(query).toHaveValue("egohygiene.io");
  await page.evaluate(() => {
    document.documentElement.style.fontSize = "200%";
  });
  await checkWidth(page, 768, 1024);
  await expect(page.locator("html")).toHaveCSS("font-size", "32px");
  await page.getByRole("tab", { name: "Relationship map" }).click();
  const inspect = page.getByRole("combobox", { name: "Inspect a node" });
  await inspect.selectOption("module:roadmap");
  await expect(inspect).toHaveValue("module:roadmap");
  await checkWidth(page, 768, 1024);
});

test.describe("touch catalog", () => {
  test.use({ hasTouch: true, deviceScaleFactor: 2 });
  test("artwork, focus and purchase state survive portrait-to-landscape rotation", async ({
    page,
  }, testInfo) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/store/products/static-bloom-mug");
    const status = page.getByText("Preview — not for sale yet", { exact: true });
    await expect(status).toBeVisible();
    await testInfo.attach("portrait", { body: await page.screenshot(), contentType: "image/png" });
    const opener = page.getByRole("button", { name: "View artwork: Static Bloom Mug" });
    await opener.tap();
    const dialog = page.getByRole("dialog", { name: "Static Bloom Mug" });
    const close = dialog.getByRole("button", { name: "Close artwork viewer" });
    await expect(close).toBeFocused();
    await checkWidth(page, 844, 390);
    await expect(close).toBeInViewport();
    await testInfo.attach("landscape", { body: await page.screenshot(), contentType: "image/png" });
    await page.keyboard.press("Escape");
    await expect(dialog).toHaveCount(0);
    await expect(opener).toBeFocused();
    await checkWidth(page, 390, 844);
    await expect(status).toBeVisible();
    await expect(page.getByRole("link", { name: /buy|checkout/i })).toHaveCount(0);
  });
});
