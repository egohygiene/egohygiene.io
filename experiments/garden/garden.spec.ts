import { expect, type Page, test } from "@playwright/test";

const observed = new WeakMap<Page, string[]>();
test.afterEach(async ({ page }) => {
  expect(observed.get(page)).toEqual([]);
});

test.beforeEach(async ({ page, context, baseURL }) => {
  const failures: string[] = [];
  page.on("pageerror", (error) => failures.push(error.message));
  await context.route("**/*", (route) => {
    const request = route.request();
    if (
      !baseURL ||
      new URL(request.url()).origin !== new URL(baseURL).origin ||
      request.method() !== "GET"
    ) {
      failures.push(request.url());
      return route.abort();
    }
    return route.continue();
  });
  await context.routeWebSocket("**/*", (socket) => {
    failures.push(socket.url());
    socket.close();
  });
  observed.set(page, failures);
  await page.goto("/garden");
  await expect(page.getByRole("heading", { name: "Mind Garden", exact: true })).toBeVisible();
  await expect(page.locator("meta[name=robots]")).toHaveAttribute("content", "noindex,nofollow");
});

test("local keyboard search and filters preserve canonical sources and related links", async ({
  page,
}) => {
  const search = page.getByRole("searchbox", { name: "Search notes" });
  const status = page.getByRole("status");
  await expect(status).toHaveText("4 notes");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  await expect(search).toBeFocused();
  await page.keyboard.type("coastal walk");
  await expect(status).toHaveText("1 note");
  const card = page.getByRole("article");
  await expect(card).toHaveCount(1);
  await expect(card.getByRole("link", { name: "Recording a coastal walk" })).toHaveAttribute(
    "href",
    "https://field-notes.example.test/garden/notes/coastal-walks/",
  );
  await expect(card.getByRole("link", { name: "Mapping the dawn chorus" })).toHaveAttribute(
    "href",
    "https://listening-room.example.test/garden/notes/dawn-chorus/",
  );
  await expect(page).toHaveURL("/garden");
  await page.getByRole("combobox", { name: "Domain" }).selectOption("sound");
  await expect(status).toContainText("No matching notes");
  await page.getByRole("button", { name: "Clear filters" }).click();
  await expect(search).toBeFocused();
  await expect(status).toHaveText("4 notes");
  await search.fill("observation");
  await expect(status).toHaveText("2 notes");
  await page.getByRole("combobox", { name: "Repository" }).selectOption("field-notes");
  await expect(status).toHaveText("1 note");
  await page.reload();
  await expect(status).toHaveText("4 notes");
});

test("reflows at 320px with large text and opens provenance with the keyboard", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 680 });
  await page.emulateMedia({ reducedMotion: "reduce", forcedColors: "active" });
  await page.evaluate(() => {
    document.documentElement.style.fontSize = "200%";
  });
  await page.locator("summary").first().press("Enter");
  await expect(page.getByText(/Fictional garden editors/).first()).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  const link = page.getByRole("link", { name: "Machine-readable catalog" });
  await expect(link).toHaveAttribute("href", "/garden/catalog.json");
  const response = await page.request.get("/garden/catalog.json");
  expect(response.status()).toBe(200);
  expect(response.headers()["x-robots-tag"]).toContain("noindex");
  expect(await response.json()).toMatchObject({
    synthetic: true,
    status: "ready",
    trust: "untrusted-evidence",
  });
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("static browsing and all four source links remain usable", async ({ page }) => {
    await expect(page.getByRole("searchbox")).toHaveCount(0);
    await expect(page.locator("article h3 a")).toHaveCount(4);
    await expect(
      page.getByRole("navigation", { name: "Repository gardens" }).getByRole("link"),
    ).toHaveCount(2);
    await page.goto("/garden/");
    await expect(page.locator("article h3 a")).toHaveCount(4);
  });
});
