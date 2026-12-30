import { expect, test } from "@playwright/test";

test.use({ reducedMotion: "reduce" });
for (const width of [390, 1280]) {
  test.describe(`Static navigation at ${width}px`, () => {
    test.use({ viewport: { width, height: 840 }, javaScriptEnabled: false });
    test("browse from a chakra to canonical Synapses by keyboard and Back", async ({ page }) => {
      await page.goto("/chakras");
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
