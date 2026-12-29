import type { Locator, Page } from "@playwright/test";
import { expect, test } from "@playwright/test";

async function tabTo(page: Page, target: Locator) {
  for (let count = 0; count < 20; count += 1) {
    await page.keyboard.press("Tab");
    if (await target.evaluate((element) => element === document.activeElement)) return;
  }
  await expect(target, "Shared controls must remain reachable by Tab").toBeFocused();
}

/** These selected components have opaque flat backgrounds; reject unsupported surfaces. */
async function opaqueTextContrast(target: Locator) {
  return target.evaluate((element) => {
    const style = getComputedStyle(element);
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 1;
    const context = canvas.getContext("2d", { willReadFrequently: true });
    function color(value: string) {
      if (!context) throw new Error("Color parser is unavailable");
      context.clearRect(0, 0, 1, 1);
      context.fillStyle = value;
      context.fillRect(0, 0, 1, 1);
      return Array.from(context.getImageData(0, 0, 1, 1).data);
    }
    const foreground = color(style.color);
    const background = color(style.backgroundColor);
    if (style.backgroundImage !== "none" || style.opacity !== "1" || background[3] !== 255) {
      throw new Error("This contrast sample requires a fully opaque, flat surface");
    }
    if (foreground[3] !== 255) throw new Error("This contrast sample requires opaque text");
    function luminance(rgb: number[]) {
      const linear = rgb.slice(0, 3).map((value) => {
        const normalized = value / 255;
        return normalized <= 0.04045 ? normalized / 12.92 : ((normalized + 0.055) / 1.055) ** 2.4;
      });
      return (linear[0] ?? 0) * 0.2126 + (linear[1] ?? 0) * 0.7152 + (linear[2] ?? 0) * 0.0722;
    }
    const front = luminance(foreground);
    const back = luminance(background);
    return {
      text: element.textContent?.trim(),
      foreground,
      background,
      ratio: (Math.max(front, back) + 0.05) / (Math.min(front, back) + 0.05),
    };
  });
}

test("playground app loads shared components", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1, name: /Playground/i })).toBeVisible();
  await expect(page.getByRole("button", { name: "Primary" })).toBeVisible();
  await expect(page.getByRole("heading", { level: 2, name: "Visualization" })).toBeVisible();
});

// #49: this consumer imports the shared styles without the public website's overrides.
// Keep browser execution deferred to the final local pass; listing these tests is not a pass.
for (const theme of ["light", "dark", "high-contrast"]) {
  test(`shared action text and changing motion preferences work independently in ${theme}`, async ({
    page,
  }, testInfo) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("/");
    await page.getByLabel("Theme", { exact: true }).selectOption(theme);
    await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
    const primary = page.getByRole("button", { name: "Primary", exact: true });
    const secondary = page.getByRole("button", { name: "Secondary", exact: true });
    const ghost = page.getByRole("button", { name: "Ghost", exact: true });
    const spinner = page.getByRole("status", { name: "Loading", exact: true });
    const evidence = [];
    for (const sample of [primary, secondary, page.locator(".eh-orbit__core")]) {
      const measured = await opaqueTextContrast(sample);
      expect(measured.ratio, JSON.stringify(measured)).toBeGreaterThanOrEqual(4.5);
      evidence.push(measured);
    }
    await expect(spinner).toBeVisible();
    await expect(spinner).not.toHaveCSS("animation-name", "none");
    const initialTransitions = await primary.evaluate((element) =>
      getComputedStyle(element)
        .transitionDuration.split(",")
        .map((value) => Number.parseFloat(value)),
    );
    expect(initialTransitions.some((duration) => duration > 0)).toBe(true);

    // Simulate a downstream scrolling preference after the package CSS has loaded.
    // Reduced motion must still win without the main website's application override.
    await page.addStyleTag({ content: "html { scroll-behavior: smooth; }" });
    await expect(page.locator("html")).toHaveCSS("scroll-behavior", "smooth");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(page.locator("html")).toHaveCSS("scroll-behavior", "auto");
    await expect(spinner).toHaveCSS("animation-name", "none");
    await expect(spinner).toHaveAccessibleName("Loading");
    for (const target of [primary, secondary, ghost]) {
      await target.hover();
      await expect(target).toHaveCSS("transition-duration", "0s");
      await expect(target).toHaveCSS("transform", "none");
      await tabTo(page, target);
      await expect(target).toBeFocused();
      await expect(target).toHaveCSS("outline-style", "solid");
      const width = await target.evaluate((element) =>
        Number.parseFloat(getComputedStyle(element).outlineWidth),
      );
      expect(width).toBeGreaterThanOrEqual(3);
    }
    await page.keyboard.press("Shift+Tab");
    await expect(secondary).toBeFocused();
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await expect(spinner).not.toHaveCSS("animation-name", "none");
    await expect(page.locator("html")).toHaveCSS("scroll-behavior", "smooth");
    await testInfo.attach("shared-opaque-text-contrast", {
      body: JSON.stringify(evidence, null, 2),
      contentType: "application/json",
    });
  });
}

test("forced colors preserve shared controls, loading status and readable visualization text", async ({
  page,
}) => {
  await page.emulateMedia({ forcedColors: "active", reducedMotion: "reduce" });
  await page.goto("/");
  const themeControl = page.getByLabel("Theme", { exact: true });
  for (const theme of ["light", "dark", "high-contrast"]) {
    await themeControl.selectOption(theme);
    await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
    await themeControl.blur();
    for (const target of [
      themeControl,
      page.getByRole("button", { name: "Primary", exact: true }),
      page.getByRole("button", { name: "Secondary", exact: true }),
      page.getByRole("button", { name: "Ghost", exact: true }),
    ]) {
      await tabTo(page, target);
      await expect(target).toBeFocused();
      await expect(target).toHaveCSS("outline-style", "solid");
      const width = await target.evaluate((element) =>
        Number.parseFloat(getComputedStyle(element).outlineWidth),
      );
      expect(width).toBeGreaterThanOrEqual(3);
    }
    const spinner = page.getByRole("status", { name: "Loading", exact: true });
    await expect(spinner).toBeVisible();
    await expect(spinner).toHaveCSS("animation-name", "none");
    await expect(spinner).toHaveCSS("border-top-style", "solid");
    const spinnerWidth = await spinner.evaluate((element) =>
      Number.parseFloat(getComputedStyle(element).borderTopWidth),
    );
    expect(spinnerWidth).toBeGreaterThan(0);
    for (const label of ["available", "development", "planned", "balance"]) {
      await expect(page.getByText(label, { exact: true })).toBeVisible();
    }
  }
});

test("keyboard discovery, lazy loading and recovery from an empty search", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 780 });
  const response = await page.goto("/");
  expect(response?.headers()["x-robots-tag"]).toContain("noindex");
  await expect(page.locator("meta[name=robots]")).toHaveAttribute("content", /noindex/);
  const search = page.getByRole("searchbox", { name: "Search experiments" });
  const article = page.getByRole("region", { name: "Experiments" }).getByRole("article");
  await expect(article).toContainText("threshold for normal text");
  const ink = page.getByLabel("Ink", { exact: true });
  const paper = page.getByLabel("Paper", { exact: true });
  const before = await ink.inputValue();
  await page.getByRole("button", { name: "Swap colors" }).press("Enter");
  await expect(paper).toHaveValue(before);
  await search.fill("visualization");
  await expect(article).toHaveAccessibleName("Orbit scale");
  const slider = page.getByRole("slider");
  await slider.press("ArrowRight");
  await expect(slider).toHaveValue("210");
  await search.fill("unknown");
  await page.getByRole("button", { name: "Clear filters" }).press("Enter");
  await expect(search).toBeFocused();
  await page.getByRole("combobox", { name: "Status", exact: true }).selectOption("active");
  await expect(article).toHaveAccessibleName("Orbit scale");
  await page.getByRole("combobox", { name: "Status", exact: true }).selectOption("");
  const navigation = page.getByRole("navigation", { name: "Select an experiment" });
  const orbit = navigation.getByRole("button", { name: /Orbit scale/ });
  await orbit.press("Enter");
  await expect(orbit).toHaveAttribute("aria-pressed", "true");
  await expect(slider).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("a failed optional study stays isolated from shared controls", async ({ page }) => {
  let requested = false;
  await page.route("**/assets/orbit-*.js", (route) => {
    requested = true;
    return route.abort();
  });
  await page.goto("/");
  await expect(page.getByRole("button", { name: "Swap colors" })).toBeVisible();
  expect(requested).toBe(false);
  await page.getByRole("button", { name: /Orbit scale/ }).click();
  await expect(page.getByRole("alert")).toContainText("could not load");
  expect(requested).toBe(true);
  await page.getByRole("button", { name: /Ink and paper/ }).click();
  await expect(page.getByRole("alert")).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Swap colors" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Primary", exact: true })).toBeVisible();
});

async function openMug(page: Page, touch = false) {
  const scenes: string[] = [];
  page.on("request", (request) => {
    const path = new URL(request.url()).pathname;
    if (path.includes("mug-scene")) scenes.push(path);
  });
  await page.goto("/");
  const choice = page
    .getByRole("navigation", { name: "Select an experiment" })
    .getByRole("button", { name: /Wraparound mug/ });
  if (touch) await choice.tap();
  else await choice.press("Enter");
  const study = page.getByRole("article", { name: "Wraparound mug" });
  const poster = study.getByRole("img", { name: "Sunrise mug, front view", exact: true });
  const start = study.getByRole("button", { name: "Start 3D", exact: true });
  const canvas = study.locator("canvas");
  await expect(poster).toBeVisible();
  await expect(canvas).toHaveCount(0);
  expect(scenes).toEqual([]);
  return { study, poster, start, canvas, scenes };
}

test.describe("Wraparound mug", () => {
  test.use({ contextOptions: { reducedMotion: "no-preference" }, serviceWorkers: "block" });

  test("loads the scene only on request and turns with buttons, arrows and drag", async ({
    page,
  }) => {
    const { study, poster, start, canvas, scenes } = await openMug(page);
    await start.press("Enter");
    await expect(canvas).toBeVisible();
    await expect(poster).toHaveCount(0);
    expect(scenes).toHaveLength(1);

    const angle = study.locator("output");
    await expect(angle).toHaveText("0°");
    await study.getByRole("button", { name: "Turn right" }).click();
    await expect(angle).toHaveText("30°");
    await study.getByRole("button", { name: "Turn left" }).click();
    await expect(angle).toHaveText("0°");
    await canvas.press("ArrowRight");
    await expect(angle).toHaveText("30°");
    await canvas.press("ArrowLeft");
    await expect(angle).toHaveText("0°");

    await canvas.scrollIntoViewIfNeeded();
    const box = await canvas.boundingBox();
    if (!box) throw new Error("Missing mug canvas");
    const y = box.y + box.height / 2;
    await page.mouse.move(box.x + box.width / 3, y);
    await page.mouse.down();
    await page.mouse.move(box.x + (2 * box.width) / 3, y, { steps: 5 });
    await page.mouse.up();
    await expect(angle).not.toHaveText("0°");
    await study.getByRole("button", { name: "Reset view" }).click();
    await expect(angle).toHaveText("0°");
    await study.getByRole("button", { name: "Show still" }).click();
    await expect(poster).toBeVisible();
    await expect(canvas).toHaveCount(0);
  });

  test("a browser without WebGL2 retains the poster and usable library", async ({ page }) => {
    await page.addInitScript(() => {
      HTMLCanvasElement.prototype.getContext = new Proxy(HTMLCanvasElement.prototype.getContext, {
        apply(target, canvas, args) {
          return args[0] === "webgl2" ? null : Reflect.apply(target, canvas, args);
        },
      });
    });
    const { study, poster, start, canvas } = await openMug(page);
    await start.click();
    await expect(study).toContainText("3D unavailable");
    await expect(poster).toBeVisible();
    await expect(canvas).toHaveCount(0);
    await page.getByRole("button", { name: /Ink and paper/ }).click();
    await expect(page.getByRole("button", { name: "Swap colors" })).toBeVisible();
  });

  test("reduced motion keeps the study static at desktop width", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    const { start, scenes } = await openMug(page);
    await expect(start).toHaveCount(0);
    expect(scenes).toEqual([]);
  });

  test.describe("touch", () => {
    test.use({ hasTouch: true, viewport: { width: 390, height: 844 } });

    test("the poster fits a phone and remains the only view through 600px", async ({ page }) => {
      const { poster, start, canvas, scenes } = await openMug(page, true);
      for (const width of [390, 600]) {
        await page.setViewportSize({ width, height: 844 });
        await expect(start).toHaveCount(0);
        await expect(poster).toBeVisible();
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
          width,
        );
      }
      await page.setViewportSize({ width: 601, height: 844 });
      await expect(start).toBeVisible();
      await expect(canvas).toHaveCount(0);
      expect(scenes).toEqual([]);
    });
  });
});
