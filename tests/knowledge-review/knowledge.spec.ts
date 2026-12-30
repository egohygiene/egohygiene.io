import { expect, test } from "@playwright/test";

test.use({ contextOptions: { reducedMotion: "reduce" } });
for (const width of [390, 1280]) {
  test.describe(`Static navigation at ${width}px`, () => {
    test.use({ viewport: { width, height: 840 }, javaScriptEnabled: false });
    test("browse from a chakra to canonical Synapses by keyboard and Back", async ({ page }) => {
      await page.goto("/chakras");
      expect(
        await page.evaluate(() => matchMedia("(prefers-reduced-motion: reduce)").matches),
      ).toBe(true);
      await expect(page.locator("ol.chakras a")).toHaveCount(7);
      await expect(page.getByText(/optional spiritual reading/)).toBeVisible();
      const root = page.getByRole("link", { name: /Root ·/ });
      await root.focus();
      await page.keyboard.press("Enter");
      await expect(page).toHaveURL(/\/chakras\/root$/);
      await expect(page.locator("ol.results a")).toHaveText(["At the open window", "First light"]);
      const older = page.getByRole("link", { name: "Older" });
      await older.focus();
      await page.keyboard.press("Enter");
      await expect(page).toHaveURL(/\/chakras\/root\/page\/2$/);
      await page.reload();
      await expect(page.locator("ol.results a")).toHaveText(["The old road"]);
      await page.locator("ol.results a").click();
      await expect(page).toHaveURL(/\/synapses\/old-road$/);
      await page.goBack();
      await page.getByRole("link", { name: "Newer" }).click();
      await expect(page.getByText("Page 1 of 2")).toBeVisible();
      await expect(page.locator("canvas,script")).toHaveCount(0);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
        true,
      );
    });
    test("empty, untagged and multi-tagged entries keep categories and all Pillars", async ({
      page,
    }) => {
      await page.goto("/chakras/crown");
      await expect(page.getByText(/No Synapses here yet/)).toBeVisible();
      await page.getByText("Categories and Pillars").click();
      await expect(page.locator('a[href^="/synapses/pillar/"]')).toHaveCount(12);
      await page.getByRole("link", { name: "Field notes" }).click();
      await page.getByRole("link", { name: "At the open window" }).click();
      await expect(page).toHaveURL(/\/synapses\/window$/);
      await expect(
        page.getByRole("navigation", { name: "Chakras for this Synapse" }).getByRole("link"),
      ).toHaveCount(2);
      await page.goto("/synapses/pillar/pillar-1");
      await page.getByRole("link", { name: "A quiet pause" }).click();
      await expect(page.getByRole("navigation", { name: "Chakras for this Synapse" })).toHaveCount(
        0,
      );
      await page.goto("/synapses");
      await expect(page.locator("ol.results a")).toHaveText([
        "At the open window",
        "A quiet pause",
      ]);
      expect((await page.request.get("/synapses/draft")).status()).toBe(404);
    });
  });
}

for (const width of [390, 1280]) {
  test(`opt-in audio, rights and canonical recording links at ${width}px`, async ({
    page,
    baseURL,
    browserName,
  }) => {
    await page.setViewportSize({ width, height: 880 });
    const downloads: string[] = [];
    const remote: string[] = [];
    page.on("request", (request) => {
      const url = new URL(request.url());
      if (url.origin !== baseURL) remote.push(request.url());
      if (url.pathname.startsWith("/audio/")) downloads.push(url.pathname);
    });
    await page.goto("/glossary/space");
    await expect(page.getByText("No recordings available for this term.")).toBeVisible();
    await expect(page.locator("audio")).toHaveCount(0);
    await page.goto("/glossary/stillness");
    await expect(page.locator("audio")).toHaveCount(1);
    await page.goto("/glossary/listening");
    await expect(page.getByText(/Generated wind · local test only/)).toHaveCount(2);
    await expect(page.locator("audio")).toHaveCount(2);
    await expect(page.locator("audio[autoplay]")).toHaveCount(0);
    const summary = page.getByText("Listen to A passing breeze");
    await summary.focus();
    await page.keyboard.press("Enter");
    const player = page.getByLabel("A passing breeze by Foley workshop");
    await expect(player).toBeHidden();
    await expect(player).toHaveAttribute("preload", "none");
    expect(await player.evaluate((el: HTMLAudioElement) => el.paused)).toBe(true);
    expect(downloads).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
    const fallback = page.getByRole("link", { name: "Open A passing breeze directly" });
    await expect(fallback).toHaveAttribute("href", "/audio/breeze.wav");
    const play = page.getByRole("button", { name: "Play A passing breeze" });
    await play.focus();
    await page.keyboard.press("Enter");
    await expect.poll(() => downloads.includes("/audio/breeze.wav")).toBe(true);
    expect(downloads).not.toContain("/audio/dusk.wav");
    if (browserName === "chromium") {
      await expect(player).toBeVisible();
      await expect
        .poll(() => player.evaluate((el: HTMLAudioElement) => el.currentTime))
        .toBeGreaterThan(0);
      await page.keyboard.press("Space");
      await expect.poll(() => player.evaluate((el: HTMLAudioElement) => el.paused)).toBe(true);
    }
    await page.getByRole("link", { name: "A passing breeze", exact: true }).click();
    await expect(page).toHaveURL(/\/recordings\/breeze$/);
    await expect(page.getByRole("link", { name: "At the open window" })).toHaveAttribute(
      "href",
      "/synapses/window",
    );
    await expect(page.getByRole("link", { name: "Stillness" })).toHaveAttribute(
      "href",
      "/glossary/stillness",
    );
    expect(remote).toEqual([]);
  });
}

test("a failed preview preserves the direct link and a retry", async ({ page }) => {
  await page.route("**/audio/breeze.wav", (route) =>
    route.fulfill({ status: 404, body: "Unavailable" }),
  );
  await page.goto("/glossary/stillness");
  await page.getByText("Listen to A passing breeze").click();
  const play = page.getByRole("button", { name: "Play A passing breeze" });
  await play.click();
  await expect(page.getByRole("status")).toContainText("Playback unavailable");
  await expect(play).toBeVisible();
  await expect(page.getByRole("link", { name: "Open A passing breeze directly" })).toBeVisible();
});
test.describe("without player JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("a keyboard user can still reach the file and the credited recording", async ({ page }) => {
    await page.goto("/glossary/stillness");
    const summary = page.getByText("Listen to A passing breeze");
    await summary.focus();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("link", { name: "Open A passing breeze directly" })).toBeVisible();
    await expect(page.getByRole("button")).toHaveCount(0);
    await expect(page.getByRole("link", { name: "A passing breeze", exact: true })).toHaveAttribute(
      "href",
      "/recordings/breeze",
    );
  });
});
