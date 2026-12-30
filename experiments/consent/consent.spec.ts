import { expect, type Page, test } from "@playwright/test";

const requests = new WeakMap<Page, string[]>();
const delayed = new WeakMap<Page, Promise<void>>();
const errors = new WeakMap<Page, string[]>();
const sample = (page: Page) => page.getByRole("button", { name: /Sample visits/ });
const accept = (page: Page) => page.getByRole("button", { name: "Allow all available" });
const withdraw = (page: Page) => page.getByRole("button", { name: "Use necessary only" });

test.beforeEach(async ({ page, context, baseURL }) => {
  const observed: string[] = [];
  const scripts: string[] = [];
  requests.set(page, scripts);
  errors.set(page, observed);
  page.on("pageerror", (error) => observed.push(error.message));
  await context.routeWebSocket("**/*", (socket) => {
    observed.push(socket.url());
    socket.close();
  });
  await context.route("**/*", async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    if (url.origin !== baseURL || request.method() !== "GET") {
      observed.push(request.url());
      return route.abort();
    }
    const purpose = url.pathname.match(/\/mock-([a-z]+)-.*\.js$/)?.[1];
    if (purpose) scripts.push(purpose);
    if (purpose === "analytics") await delayed.get(page);
    return route.continue();
  });
});

test.afterEach(async ({ page }) => {
  expect(errors.get(page)).toEqual([]);
});

test("keys control independent scripts, restore choices and withdraw in one action", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.getByRole("status")).toHaveText("Optional demos are off.");
  await expect(page.locator('meta[http-equiv="Content-Security-Policy"]')).toHaveAttribute(
    "content",
    /default-src 'none'; script-src 'self'/,
  );
  const first = page.getByRole("checkbox", { name: /Analytics/ });
  await page.keyboard.press("Tab");
  await expect(first).toBeFocused();
  await page.keyboard.press("Space");
  await expect(first).toBeChecked();
  expect(requests.get(page)).toEqual([]);
  for (let i = 0; i < 5; i++) await page.keyboard.press("Tab");
  await expect(page.getByRole("button", { name: "Save choices" })).toBeFocused();
  await page.keyboard.press("Enter");
  await sample(page).click();
  await expect(sample(page)).toHaveText("Sample visits · 1");
  expect(requests.get(page)).toEqual(["analytics"]);
  await page.reload();
  await expect(first).toBeChecked();
  await expect(sample(page)).toBeVisible();
  await accept(page).click();
  await expect(page.getByText("Sample offer", { exact: true })).toBeVisible();
  await expect(page.locator("html")).toHaveClass("palette-demo");
  expect(new Set(requests.get(page))).toEqual(
    new Set(["analytics", "advertising", "personalization"]),
  );
  await withdraw(page).focus();
  await page.keyboard.press("Enter");
  await expect(withdraw(page)).toBeFocused();
  await expect(page.getByRole("status")).toHaveText("All optional demos are off.");
  await expect(sample(page)).toHaveCount(0);
  await expect(page.getByText("Sample offer", { exact: true })).toHaveCount(0);
  await expect(page.locator("html")).not.toHaveClass("palette-demo");
  const count = requests.get(page)?.length;
  await page.reload();
  await expect(withdraw(page)).toBeEnabled();
  await expect(first).not.toBeChecked();
  expect(requests.get(page)).toHaveLength(count ?? 0);
});

test("policy, configuration and region changes each invalidate saved choices", async ({ page }) => {
  await page.goto("/");
  for (const next of ["/?revision", "/?revision&config", "/?revision&config&unknown"]) {
    await accept(page).click();
    await expect(sample(page)).toBeVisible();
    const count = requests.get(page)?.length;
    await page.goto(next);
    await expect(page.getByRole("status")).toContainText("review your choices again");
    await expect(sample(page)).toHaveCount(0);
    expect(requests.get(page)).toHaveLength(count ?? 0);
  }
  await expect(page.getByRole("checkbox", { name: /Advertising/ })).toBeDisabled();
  await accept(page).click();
  await expect(sample(page)).toBeVisible();
  await expect(page.getByText("Sample offer", { exact: true })).toHaveCount(0);
});

test("storage denied and service unavailable both block optional requests", async ({ page }) => {
  await page.goto("/");
  await accept(page).click();
  await expect(sample(page)).toBeVisible();
  await expect(page.getByText("Sample offer", { exact: true })).toBeVisible();
  await expect(page.locator("html")).toHaveClass("palette-demo");
  const count = requests.get(page)?.length;
  await page.goto("/?unavailable");
  await expect(page.getByRole("status")).toContainText("Cannot verify");
  await accept(page).click();
  await expect(page.getByRole("checkbox", { name: /Analytics/ })).not.toBeChecked();
  await page.addInitScript(() => {
    Object.defineProperty(window, "sessionStorage", {
      get() {
        throw new DOMException("Storage denied", "SecurityError");
      },
    });
  });
  await page.goto("/");
  await expect(page.getByRole("status")).toContainText("Cannot verify");
  await accept(page).click();
  await expect(sample(page)).toHaveCount(0);
  expect(requests.get(page)).toHaveLength(count ?? 0);
});

test("Spanish policy is legible at 320px with enlarged text and reduced motion", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/?lang=es");
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await expect(page.getByRole("heading", { name: "Tus opciones de privacidad" })).toBeVisible();
  await page.evaluate(() => {
    document.documentElement.style.fontSize = "200%";
  });
  await page.locator("summary").press("Enter");
  await expect(page.getByText(/Este ejemplo privado/)).toBeVisible();
  await page.getByRole("button", { name: "Permitir todo lo disponible" }).click();
  await expect(page.getByText("Oferta de ejemplo", { exact: true })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  await page.getByRole("button", { name: "Solo lo necesario" }).click();
  await expect(page.getByRole("status")).toContainText("desactivadas");
});

test("withdrawing while a script downloads prevents late startup", async ({ page }) => {
  let release = () => {};
  const held = new Promise<void>((resolve) => {
    release = resolve;
  });
  delayed.set(page, held);
  await page.goto("/");
  const pending = page.waitForRequest("**/mock-analytics-*.js");
  await accept(page).click();
  await pending;
  const finished = page.waitForResponse("**/mock-analytics-*.js");
  await withdraw(page).click();
  release();
  await finished;
  await accept(page).click();
  await expect(sample(page)).toHaveCount(1);
  await withdraw(page).click();
  await expect(sample(page)).toHaveCount(0);
});

test.describe("static delivery", () => {
  test.use({ javaScriptEnabled: false });
  test("without JavaScript the page requests no optional scripts", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByText(/Enable JavaScript to review/)).toBeVisible();
    expect(requests.get(page)).toEqual([]);
  });
});
