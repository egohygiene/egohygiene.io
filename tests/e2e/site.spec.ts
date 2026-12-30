import type { Locator, Page } from "@playwright/test";
import { expect, test } from "@playwright/test";

const failures = new WeakMap<Page, string[]>();

test.use({ serviceWorkers: "block" });

test.beforeEach(async ({ context, page, baseURL }) => {
  const observed: string[] = [];
  failures.set(page, observed);
  const origin = new URL(baseURL ?? "http://127.0.0.1:4173").origin;
  page.on("pageerror", (error) => observed.push(error.message));
  await context.route("**/*", async (route) => {
    const request = route.request();
    if (new URL(request.url()).origin !== origin || request.method() !== "GET") {
      observed.push(`Blocked request: ${request.method()} ${request.url()}`);
      return route.abort("blockedbyclient");
    }
    const response = await route.fetch({ maxRedirects: 0 });
    if (response.status() >= 300) {
      observed.push(`Unexpected response: ${response.status()} ${request.url()}`);
      return route.abort("blockedbyclient");
    }
    return route.fulfill({ response });
  });
  await context.routeWebSocket("**/*", (socket) => {
    observed.push(`Blocked WebSocket: ${socket.url()}`);
    socket.close();
  });
});

test.afterEach(async ({ page }) => {
  expect(
    failures.get(page),
    "The production shell uses only successful local GET requests",
  ).toEqual([]);
});

test("primary site loads, navigates, and supports theming", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1, name: /A little more human/i })).toBeVisible();
  const logo = page.getByRole("banner").locator(".site-wordmark img");
  await expect(logo).toHaveAttribute("src", "/icons/icon-192x192.png");
  await expect.poll(() => logo.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBe(192);
  const identity = page.getByRole("img", {
    name: "Ego Hygiene’s cyan and magenta yin-yang symbol",
  });
  await expect(identity).toHaveAttribute("src", "/icons/icon-512x512.png");
  await expect
    .poll(() => identity.evaluate((image: HTMLImageElement) => image.naturalWidth))
    .toBe(512);
  await page.getByRole("link", { name: /Discover Ego Hygiene/i }).click();
  await expect(page.getByRole("heading", { level: 1, name: /About Ego Hygiene/i })).toBeVisible();
  await page.goto("/ecosystem");
  await expect(
    page.getByRole("heading", { level: 1, name: /The Ego Hygiene ecosystem/i }),
  ).toBeVisible();
  await expect(page.getByRole("heading", { level: 2, name: "Mindcap" })).toBeVisible();
  await page.getByLabel("Theme").selectOption("high-contrast");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "high-contrast");
  await page.goto("/missing-route?lang=en");
  await expect(page.getByRole("heading", { level: 1, name: /Page not found/i })).toBeVisible();
  await page.reload();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Page not found");
  const recovery = page.getByRole("link", { name: "Return home", exact: true });
  await expect(recovery).toHaveAttribute("href", "/?lang=en");
  await recovery.click();
  await expect(page).toHaveURL("/?lang=en");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("A little more human.");
});

test.describe("Intelligence metadata", () => {
  const dashboard = "/intelligence/dashboard/";

  async function expectDashboard(page: Page) {
    const canonical = `https://egohygiene.io${dashboard}`;
    const title = "Intelligence Dashboard";
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Dashboard");
    await expect(page).toHaveTitle(title);
    await expect(page.locator('head meta[property="og:title"]')).toHaveAttribute("content", title);
    await expect(page.locator('head meta[name="twitter:title"]')).toHaveAttribute("content", title);
    await expect(page.locator('head link[rel="canonical"]')).toHaveAttribute("href", canonical);
    await expect(page.locator('head meta[property="og:url"]')).toHaveAttribute(
      "content",
      canonical,
    );
    await expect(page.locator('head meta[name="robots"]')).toHaveAttribute(
      "content",
      "noindex,follow",
    );
  }

  test.describe("before scripts", () => {
    test.use({ javaScriptEnabled: false });

    test("the generated dashboard has its own title and canonical URL", async ({ page }) => {
      await page.goto(dashboard);
      await expect(page.locator("#root")).toHaveAttribute("data-prerendered-path", dashboard);
      await expectDashboard(page);
    });
  });

  test("client navigation and hydration preserve the published dashboard identity", async ({
    page,
  }) => {
    await page.goto("/intelligence/");
    await page.getByRole("tab", { name: "Explore views", exact: true }).click();
    await page
      .getByRole("tabpanel", { name: "Explore views", exact: true })
      .getByRole("link", { name: "Dashboard", exact: true })
      .click();
    await expect(page).toHaveURL(/\/intelligence\/dashboard\/(?:\?|$)/);
    // Client navigation retains the overview document. Reload serves the dashboard itself.
    await expect(page.locator("#root")).toHaveAttribute("data-prerendered-path", "/intelligence/");
    await expectDashboard(page);
    await page.reload();
    await expect(page.locator("#root")).toHaveAttribute("data-prerendered-path", dashboard);
    // This control is disabled in the generated HTML until the graph is interactive.
    await expect(page.getByRole("combobox", { name: "Inspect a node" })).toBeEnabled();
    await expectDashboard(page);
  });

  test("an unknown dashboard path drops the fallback document's canonical URL", async ({
    page,
  }) => {
    await page.goto(`${dashboard}missing/`);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Page not found");
    await expect(page).toHaveTitle("Page not found");
    await expect(page.locator('head meta[name="robots"]')).toHaveAttribute(
      "content",
      "noindex,follow",
    );
    await expect(
      page.locator('head link[rel="canonical"], head meta[property="og:url"]'),
    ).toHaveCount(0);
  });
});

test("integrated Intelligence preserves graph interaction and slash-canonical deep routes", async ({
  page,
}) => {
  await page.goto("/intelligence/");
  await expect(
    page.getByRole("heading", { level: 1, name: "From intention to impact." }),
  ).toBeVisible();
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://egohygiene.io/intelligence/",
  );
  const mapTab = page.getByRole("tab", { name: "Relationship map", exact: true });
  await mapTab.click();
  const selection = page.getByRole("combobox", { name: "Inspect a node", exact: true });
  await expect(selection).toBeEnabled();
  await selection.selectOption("module:roadmap");
  await expect(page).toHaveURL(/graph=module%3Aroadmap/);
  await page.reload();
  await expect(mapTab).toHaveAttribute("aria-selected", "true");
  await expect(selection).toHaveValue("module:roadmap");
  await expect(page.locator(".site-header")).toHaveCount(1);
  const graph = page.getByLabel("Intelligence navigation graph", { exact: true });
  const before = await graph.getAttribute("viewBox");
  await graph.focus();
  await page.keyboard.press("ArrowRight");
  await expect.poll(() => graph.getAttribute("viewBox")).not.toBe(before);
  // Finish scrolling after SVG focus so WebKit can target the tab during the click.
  const views = page.getByRole("tab", { name: "Explore views", exact: true });
  await views.evaluate((element) =>
    element.scrollIntoView({ block: "center", behavior: "instant" }),
  );
  await views.click();
  await page
    .getByRole("tabpanel", { name: "Explore views", exact: true })
    .getByRole("link", { name: "Roadmap", exact: true })
    .click();
  await expect(page).toHaveURL(/\/roadmap\//);
  await expect(
    page.getByRole("heading", { level: 1, name: "Organization roadmap", exact: true }),
  ).toBeVisible();
  await page.reload();
  await expect(
    page.getByRole("heading", { level: 1, name: "Organization roadmap", exact: true }),
  ).toBeVisible();
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://egohygiene.io/roadmap/",
  );
});

// #60: retained for the final local Chromium pass, using the same production artifact
// and local-only request guard. These cases never activate an external repository.
const ecosystemDestinations = [
  { name: "Mindcap", path: "/mindcap", status: "development", category: "knowledge" },
  { name: "Mindgarden", path: "/mindgarden", status: "planned", category: "knowledge" },
  { name: "Renderflow", path: "/renderflow", status: "planned", category: "creative" },
  { name: "Egolint", path: "/egolint", status: "development", category: "engineering" },
  { name: "Reflector", path: "/reflector", status: "planned", category: "platform" },
  { name: "Aether", path: "/aether", status: "development", category: "platform" },
  { name: "Store", path: "/store", status: "development", category: "commerce" },
] as const;

async function expectEcosystemDestination(
  page: Page,
  destination: (typeof ecosystemDestinations)[number],
) {
  await expect(page).toHaveURL(`${destination.path}?lang=en`);
  const main = page.getByRole("main");
  const heading = main.getByRole("heading", { level: 1 });
  await expect(heading).toHaveCount(1);
  await expect(heading).toHaveText(
    destination.path === "/store" ? "The Ego Hygiene store." : destination.name,
  );
  await expect(heading).toBeVisible();
  if (destination.path === "/store") {
    await expect(
      main.getByRole("link", { name: "Back to the directory", exact: true }),
    ).toHaveCount(0);
    await expect(
      main.getByRole("heading", { name: "Ego Hygiene merchandise", exact: true }),
    ).toBeVisible();
  } else {
    await expect(main.getByText(destination.status, { exact: true })).toBeVisible();
    await expect(main.getByText(/A working app is not available here yet/)).toBeVisible();
    await expect(
      main.getByRole("link", { name: "Back to the directory", exact: true }),
    ).toHaveAttribute("href", "/ecosystem?lang=en");
  }
  await expect(page.locator('head link[rel="canonical"]')).toHaveAttribute(
    "href",
    `https://egohygiene.io${destination.path}`,
  );
}

test.describe("ecosystem card navigation", () => {
  for (const destination of ecosystemDestinations) {
    test(`${destination.name} has a keyboard-reachable local page with direct, reload and Back recovery`, async ({
      page,
    }) => {
      const direct = await page.goto(`${destination.path}?lang=en`);
      expect(direct?.status()).toBe(200);
      await expectEcosystemDestination(page, destination);

      await page.goto("/ecosystem?lang=en");
      const main = page.getByRole("main");
      const local = main
        .getByRole("heading", { level: 2, name: destination.name, exact: true })
        .getByRole("link", { name: destination.name, exact: true });
      await expect(local).toHaveCount(1);
      await expect(local).toHaveAttribute("href", `${destination.path}?lang=en`);
      await page.keyboard.press("Tab");
      await expect(page.getByRole("link", { name: "Skip to content", exact: true })).toBeFocused();
      await page.keyboard.press("Enter");
      await expect(page).toHaveURL("/ecosystem?lang=en#main-content");
      await expect(main).toBeFocused();
      await tabToEssential(page, local);
      await expect(local).toBeInViewport();
      await page.keyboard.press("Enter");
      await expectEcosystemDestination(page, destination);

      const reload = await page.reload();
      expect(reload?.status()).toBe(200);
      await expectEcosystemDestination(page, destination);
      if (destination.path !== "/store") {
        const back = page.getByRole("main").getByRole("link", {
          name: "Back to the directory",
          exact: true,
        });
        await tabToEssential(page, back);
        await page.keyboard.press("Enter");
        await expect(page).toHaveURL("/ecosystem?lang=en");
        await page.goBack();
        await expectEcosystemDestination(page, destination);
      }
      await page.goBack();
      // Skip to content created a real fragment history entry before local navigation.
      await expect(page).toHaveURL("/ecosystem?lang=en#main-content");
      await expect(local).toHaveAttribute("href", `${destination.path}?lang=en`);
      await expect(local).toBeVisible();
    });
  }

  test("external repository links are separately labelled and retain their original destinations", async ({
    page,
  }) => {
    await page.goto("/ecosystem?lang=en");
    const main = page.getByRole("main");
    const repositories = main.getByRole("link", { name: / repository on GitHub \(external\)$/ });
    await expect(repositories).toHaveCount(2);
    for (const name of ["Mindcap", "Egolint"]) {
      const repository = main.getByRole("link", {
        name: `${name} repository on GitHub (external)`,
        exact: true,
      });
      await expect(repository).toHaveAttribute(
        "href",
        `https://github.com/egohygiene/${name.toLowerCase()}`,
      );
      await expect(repository).not.toHaveAttribute("target", "_blank");
      await tabToEssential(page, repository);
      await expect(repository).toBeInViewport();
      // Inspect and focus only; the request guard would reject an external navigation.
      await expect(page).toHaveURL("/ecosystem?lang=en");
    }
    await expect(main.locator("h2 a")).toHaveCount(7);
  });
});

test.describe("ecosystem map", () => {
  test.describe("without JavaScript", () => {
    test.use({ javaScriptEnabled: false });

    test("all seven project cards still navigate directly", async ({ page }) => {
      await page.goto("/ecosystem?lang=en");
      const main = page.getByRole("main");
      await expect(main.locator("h2 a")).toHaveCount(ecosystemDestinations.length);
      for (const { name, path } of ecosystemDestinations) {
        const card = main
          .getByRole("heading", { name, level: 2, exact: true })
          .getByRole("link", { name, exact: true });
        // The static document has canonical links before the locale provider starts.
        await expect(card).toHaveAttribute("href", path);
        await card.click();
        await expect(page).toHaveURL(path);
        await expect(main.getByRole("heading", { level: 1 })).toHaveText(
          path === "/store" ? "The Ego Hygiene store." : name,
        );
        await page.goBack();
        await expect(page).toHaveURL("/ecosystem?lang=en");
      }
    });
  });

  test("every category filters the map and card list together", async ({ page }) => {
    await page.goto("/ecosystem?lang=en");
    const map = page.getByRole("region", { name: "Project map", exact: true });
    const filter = map.getByRole("combobox", { name: "Filter projects", exact: true });
    const cards = page.getByRole("main").locator("h2 a");
    const categories = new Set(ecosystemDestinations.map(({ category }) => category));
    for (const category of categories) {
      await filter.selectOption(category);
      const shown = ecosystemDestinations.filter((project) => project.category === category);
      await expect(cards).toHaveText(shown.map(({ name }) => name));
      await expect(map.getByRole("button")).toHaveCount(shown.length);
      for (const { name } of shown) {
        await expect(map.getByRole("button", { name, exact: true })).toBeVisible();
      }
    }
    await filter.selectOption({ label: "All categories" });
    await expect(cards).toHaveText(ecosystemDestinations.map(({ name }) => name));
    await expect(map.getByRole("button")).toHaveCount(ecosystemDestinations.length);
  });

  test("keyboard selection preserves language at 320px with reduced motion", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/ecosystem?lang=en");
    const map = page.getByRole("region", { name: "Project map", exact: true });
    await expect(map.getByRole("button")).toHaveCount(ecosystemDestinations.length);
    const store = map.getByRole("button", { name: "Store", exact: true });
    await tabToEssential(page, store);
    await expect(store).toBeInViewport();
    await page.keyboard.press("Enter");
    await expect(store).toHaveAttribute("aria-pressed", "true");
    const summary = map.locator('[aria-live="polite"]');
    await expect(summary).toContainText("commerce · development");
    await expect(summary).toContainText("Explore the merchandise concepts in development.");
    const visit = map.getByRole("link", { name: "Visit Store", exact: true });
    await expect(visit).toHaveAttribute("href", "/store?lang=en");
    await expect(map.getByRole("link", { name: /^Visit / })).toHaveCount(1);
    await expect(page.locator("html")).toHaveCSS("scroll-behavior", "auto");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
    await tabToEssential(page, visit);
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL("/store?lang=en");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("The Ego Hygiene store.");
    // Finish the destination's lazy artwork request before the local request guard closes.
    const artwork = page.getByRole("img", { name: /fuchsia heart/i });
    await artwork.scrollIntoViewIfNeeded();
    await artwork.evaluate((image: HTMLImageElement) => image.decode());
  });
});

test("mobile navigation closes with Escape and follows the store route", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Open navigation" });
  await toggle.click();
  await expect(page.getByRole("navigation", { name: "Primary" })).toBeVisible();
  await page
    .getByRole("navigation", { name: "Primary" })
    .getByRole("link", { name: "Store" })
    .focus();
  await page.keyboard.press("Escape");
  await expect(toggle).toBeFocused();
  await expect(toggle).toHaveAttribute("aria-expanded", "false");

  await toggle.click();
  await page
    .getByRole("navigation", { name: "Primary" })
    .getByRole("link", { name: "Store" })
    .click();
  await expect(page).toHaveURL(/\/store$/);
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
});

test("short mobile navigation keeps the theme control reachable", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 300 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open navigation" }).click();
  const theme = page.getByRole("combobox", { name: "Theme" });
  await theme.focus();
  const bounds = await theme.boundingBox();
  expect(bounds).not.toBeNull();
  expect((bounds?.y ?? 0) + (bounds?.height ?? 0)).toBeLessThanOrEqual(300);
  await theme.selectOption("high-contrast");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "high-contrast");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Open navigation" })).toBeFocused();
});

test("skip link closes the menu and reveals the start of the main content", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page.getByRole("link", { name: "Skip to content" }).focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("#main-content")).toBeFocused();
  await expect(page.getByRole("button", { name: "Open navigation" })).toHaveAttribute(
    "aria-expanded",
    "false",
  );
  const header = await page.getByRole("banner").boundingBox();
  const start = await page.locator(".landing-hero__copy > .landing-kicker").boundingBox();
  expect(header).not.toBeNull();
  expect(start).not.toBeNull();
  expect(start?.y).toBeGreaterThanOrEqual((header?.y ?? 0) + (header?.height ?? 0));
});

// The normal production runner includes these journeys with the local-only request guard above.
// Client metadata and local SPA reloads do not qualify generated HTML or the deployed host.
const essentials = [
  {
    path: "/help",
    title: "Help",
    description: /website help, accessibility feedback, store guidance and policy information/,
  },
  {
    path: "/about",
    title: "About Ego Hygiene",
    description: /ideas behind Ego Hygiene/,
  },
  {
    path: "/accessibility",
    title: "Accessibility",
    description: /accessibility information, review limitations/,
  },
  {
    path: "/store/help",
    title: "Store help",
    description: /product previews, hosted checkout, delivery information/,
  },
  {
    path: "/privacy",
    title: "Privacy draft",
    description: /provisional explanation.*privacy practices/,
  },
  {
    path: "/terms",
    title: "Terms draft",
    description: /Provisional terms.*public website/,
  },
] as const;

async function expectEssential(page: Page, route: (typeof essentials)[number]) {
  const heading = page.getByRole("main").getByRole("heading", { level: 1 });
  await expect(heading).toHaveCount(1);
  await expect(heading).toHaveText(route.title);
  await expect(heading).toBeVisible();
  await expect(page).toHaveTitle(route.title);
  const description = page.locator('head meta[name="description"]');
  await expect(description).toHaveCount(1);
  await expect(description).toHaveAttribute("content", route.description);
}

async function tabToEssential(page: Page, target: Locator) {
  for (let count = 0; count < 30; count += 1) {
    await page.keyboard.press("Tab");
    if (await target.evaluate((element) => element === document.activeElement)) return;
  }
  await expect(target, "The essential link must be reachable using Tab").toBeFocused();
}

test.describe("website essentials", () => {
  for (const route of essentials) {
    test(`${route.path} loads directly, reloads and returns to Help through the footer`, async ({
      page,
    }) => {
      const response = await page.goto(route.path);
      expect(response?.status()).toBe(200);
      await expectEssential(page, route);
      const reloaded = await page.reload();
      expect(reloaded?.status()).toBe(200);
      await expect(page).toHaveURL(route.path);
      await expectEssential(page, route);
      const footer = page.getByRole("navigation", { name: "Footer", exact: true });
      await footer.getByRole("link", { name: "Help", exact: true }).click();
      await expect(page).toHaveURL("/help");
      await expectEssential(page, essentials[0]);
    });
  }

  test("the Help hub and return links preserve the language URL across every essential destination", async ({
    page,
  }) => {
    await page.goto("/help?lang=en");
    for (const route of essentials.slice(1)) {
      const label = route.path === "/accessibility" ? "Accessibility information" : route.title;
      const destination = page.getByRole("main").getByRole("link", { name: label, exact: true });
      await expect(destination).toHaveAttribute("href", `${route.path}?lang=en`);
      await destination.click();
      await expect(page).toHaveURL(`${route.path}?lang=en`);
      await expectEssential(page, route);

      const back =
        route.path === "/about"
          ? page.getByRole("navigation", { name: "Footer", exact: true }).getByRole("link", {
              name: "Help",
              exact: true,
            })
          : page.getByRole("main").getByRole("link", { name: "More website help", exact: true });
      await expect(back).toHaveAttribute("href", "/help?lang=en");
      await back.click();
      await expect(page).toHaveURL("/help?lang=en");
      await expectEssential(page, essentials[0]);
    }
  });

  for (const viewport of [
    { width: 1280, height: 800 },
    { width: 390, height: 844 },
  ]) {
    test(`keyboard journeys at ${viewport.width}px separate public feedback from order help`, async ({
      page,
    }) => {
      await page.setViewportSize(viewport);
      await page.emulateMedia({ reducedMotion: "reduce" });
      for (const path of ["/help", "/accessibility", "/store/help"]) {
        await page.goto(`${path}?lang=en`);
        const main = page.getByRole("main");
        await expect(main.getByRole("heading", { level: 1 })).toBeVisible();
        await page.keyboard.press("Tab");
        const skip = page.getByRole("link", { name: "Skip to content", exact: true });
        await expect(skip).toBeFocused();
        await page.keyboard.press("Enter");
        await expect(main).toBeFocused();

        const feedback = main.getByRole("link", { name: /problem on GitHub/ });
        await tabToEssential(page, feedback);
        await expect(feedback).toBeFocused();
        await expect(feedback).toBeInViewport();
        await expect(feedback).toHaveAttribute(
          "href",
          "https://github.com/egohygiene/egohygiene.io/issues/new",
        );
        await expect(feedback).toHaveAccessibleDescription(
          /GitHub issues are public.*require a GitHub account.*Do not include order details.*private website-feedback channel is not published/,
        );
        // Focusing the public report link does not follow it or submit any information.
        await expect(main.locator("form, input, textarea")).toHaveCount(0);
        if (path !== "/accessibility") {
          const orders = main.getByRole("region", { name: "Help with an order", exact: true });
          await expect(orders).toContainText(
            "Public website feedback is not an order-support channel",
          );
          await expect(orders.getByRole("link")).toHaveCount(path === "/help" ? 1 : 0);
          if (path === "/help") {
            await expect(orders.getByRole("link")).toHaveAttribute("href", "/store/help?lang=en");
          }
        }

        const nextPath = path === "/help" ? "/store/help" : "/help";
        const nextTitle = path === "/help" ? "Store help" : "Help";
        const nextLink = main.getByRole("link", {
          name: path === "/help" ? "Read store help" : "More website help",
          exact: true,
        });
        await tabToEssential(page, nextLink);
        await page.keyboard.press("Enter");
        await expect(page).toHaveURL(`${nextPath}?lang=en`);
        await expect(page.getByRole("main").getByRole("heading", { level: 1 })).toHaveText(
          nextTitle,
        );
      }
    });
  }
});

test("shop help links reach the right section without sharing order details", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/store/help?lang=en");
  const links = page.getByRole("navigation", { name: "Where to get help" }).getByRole("link");
  await expect(links).toHaveCount(3);
  for (const link of await links.all()) {
    const heading = page.getByRole("heading", { name: await link.innerText(), exact: true });
    await link.focus();
    await page.keyboard.press("Enter");
    await expect(heading).toBeFocused();
    await expect(heading).toBeInViewport();
    await expect
      .poll(async () => {
        const header = await page.locator(".site-header").boundingBox();
        const target = await heading.boundingBox();
        return header && target && target.y >= header.y + header.height - 1;
      })
      .toBe(true);
    expect(new URL(page.url()).search).toBe("?lang=en");
  }
});

test.describe("Flow Lab", () => {
  test.beforeEach(async ({ page, browserName }) => {
    if (browserName !== "webkit") return;
    // WebKit draws native audio controls with local blob images that HTTP fetch cannot load.
    await page.route(/^blob:/, (route) => {
      const request = route.request();
      if (
        request.method() === "GET" &&
        request.resourceType() === "image" &&
        new URL(request.url()).origin === new URL(page.url()).origin
      ) {
        return route.continue();
      }
      return route.fallback();
    });
  });

  const sessionKey = "dreamscape.flow.v1";
  const savedSession = (page: Page) =>
    page.evaluate((key) => {
      const raw = window.sessionStorage.getItem(key);
      return raw === null ? null : JSON.parse(raw);
    }, sessionKey);

  async function openLab(page: Page, width: number) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/flowlab");
    const main = page.getByRole("main");
    await expect(main.getByRole("heading", { level: 1 })).toHaveText("Flow Lab");
    await expect(page.locator('head meta[name="robots"]')).toHaveAttribute("content", /noindex/);
    await expect(page.locator('head link[rel="canonical"]')).toHaveAttribute(
      "href",
      "https://egohygiene.io/flowlab",
    );
    return {
      main,
      sample: main.getByRole("button", { name: "Try a sample", exact: true }),
      title: main.getByLabel("Title", { exact: true }),
      create: main.getByRole("button", { name: "Create preview", exact: true }),
      status: main.getByRole("status"),
      audio: main.locator("audio[controls]"),
    };
  }

  test("a keyboard-created brief resumes after refresh and plays a local preview", async ({
    page,
  }) => {
    const { main, sample, title, create, status, audio } = await openLab(page, 1440);
    await expect(sample).toBeEnabled();
    await tabToEssential(page, sample);
    await page.keyboard.press("Enter");
    await expect(title).toBeFocused();
    await expect(title).not.toHaveValue("");
    const name = "Lanterns over the reservoir";
    await title.fill(name);
    await main.getByLabel("World", { exact: true }).fill("A quiet floating village");
    await main.getByLabel("Mood", { exact: true }).fill("Curious");
    const brief = main.getByRole("region", { name: "Creative brief", exact: true });
    await expect(brief.locator("dd")).toHaveCount(11);
    await expect(brief).toContainText(name);
    await expect(brief).toContainText("A quiet floating village");
    await expect(brief).toContainText("Curious");
    await tabToEssential(page, create);
    await page.keyboard.press("Enter");
    await expect(status).toContainText("Queued");
    await expect(main.getByRole("heading", { name, exact: true })).toBeFocused();
    const queued = await savedSession(page);
    expect(queued).toMatchObject({
      version: 1,
      simulateFailure: false,
      brief: { title: name, world: "A quiet floating village", mood: "Curious" },
    });
    await expect(page).toHaveURL("/flowlab");
    await page.reload();
    await expect(status).toContainText("Preview ready", { timeout: 10_000 });
    expect(await savedSession(page)).toEqual(queued);
    await expect(page).toHaveURL("/flowlab");
    await expect(audio).toBeVisible();
    await expect(audio).toHaveAttribute("src", /^(?:data:audio\/|blob:)/);
    const seconds = await audio.evaluate(async (player: HTMLAudioElement) => {
      player.muted = true;
      await player.play();
      player.pause();
      return player.duration;
    });
    expect(seconds).toBeCloseTo(3, 1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      1440,
    );

    await main.getByRole("button", { name: "Edit brief", exact: true }).click();
    await expect(audio).toHaveCount(0);
    await expect.poll(() => savedSession(page)).toBeNull();
    await expect(title).toBeFocused();
    await expect(title).toHaveValue(name);
    await expect(main.getByLabel("World", { exact: true })).toHaveValue("A quiet floating village");
    await expect(main.getByLabel("Mood", { exact: true })).toHaveValue("Curious");
    await main.getByRole("button", { name: "Clear all", exact: true }).click();
    await expect(title).toHaveValue("");
    await expect.poll(() => savedSession(page)).toBeNull();
  });

  test("a failed preview retries the same brief at 320px", async ({ page }) => {
    const { main, sample, title, create, status, audio } = await openLab(page, 320);
    await title.fill("Grove before sunrise");
    await sample.click();
    await expect(title).toHaveValue("Grove before sunrise");
    await expect(main.getByLabel("World", { exact: true })).not.toHaveValue("");
    await main.getByRole("checkbox", { name: "Simulate failure" }).check();
    await create.click();
    await expect(status).toContainText("Working");
    await expect(status).toContainText("Preview failed", { timeout: 10_000 });
    await expect(audio).toHaveCount(0);
    const failed = await savedSession(page);
    expect(failed).toMatchObject({
      simulateFailure: true,
      brief: { title: "Grove before sunrise" },
    });
    await main.getByRole("button", { name: "Retry", exact: true }).click();
    await expect(status).toContainText("Queued");
    await expect(status).toContainText("Preview ready", { timeout: 10_000 });
    expect(await savedSession(page)).toMatchObject({ simulateFailure: false, brief: failed.brief });
    await expect(audio).toBeVisible();
    await expect(page).toHaveURL("/flowlab");
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      320,
    );
    await main.getByRole("button", { name: "Clear all", exact: true }).click();
    await expect.poll(() => savedSession(page)).toBeNull();
    await expect(audio).toHaveCount(0);
    await expect(title).toHaveValue("");
  });

  test("denying session storage warns about refresh and still allows a preview", async ({
    page,
  }) => {
    await page.addInitScript(() => {
      Object.defineProperty(window, "sessionStorage", {
        get() {
          throw new DOMException("Storage denied", "SecurityError");
        },
      });
    });
    const { main, sample, create, status, audio } = await openLab(page, 1440);
    await sample.click();
    await create.click();
    await expect(main).toContainText("Refresh recovery unavailable");
    await expect(status).toContainText("Preview ready", { timeout: 10_000 });
    await expect(audio).toBeVisible();
    await page.reload();
    await expect(sample).toBeEnabled();
    await expect(audio).toHaveCount(0);
    await expect(page).toHaveURL("/flowlab");
  });
});

test("the store defers Intelligence until navigation", async ({ page }) => {
  const requests: string[] = [];
  page.on("request", (request) => {
    if (/\/assets\/views-.*\.(js|css)$/.test(request.url())) requests.push(request.url());
  });
  await page.goto("/store", { waitUntil: "networkidle" });
  expect(requests).toEqual([]);
  await page.locator('.site-nav__link[href="/intelligence/"]').click();
  await expect(
    page.getByRole("heading", { level: 1, name: "From intention to impact." }),
  ).toBeVisible();
  for (const ext of [".js", ".css"]) expect(requests.some((url) => url.endsWith(ext))).toBe(true);
  await page.goBack();
  await expect(page).toHaveURL(/\/store\/?$/);
  await expect(page.locator("main h1").first()).toBeVisible();
});

test.describe("static Intelligence", () => {
  test.use({ javaScriptEnabled: false });
  test("dashboard styles survive without JavaScript", async ({ page }) => {
    await page.goto("/intelligence/dashboard/");
    await expect(page.locator("main h1").first()).toBeVisible();
    expect(
      await page
        .locator('link[rel="stylesheet"][href*="/views-"]')
        .first()
        .evaluate((link: HTMLLinkElement) => !!link.sheet),
    ).toBe(true);
  });
});

test("privacy works with Do Not Track and no analytics provider", async ({ page, context }) => {
  await context.setExtraHTTPHeaders({ DNT: "1", "Sec-GPC": "1" });
  await page.goto("/privacy#choices");
  await expect(page.getByText(/Visitor analytics are off/)).toBeVisible();
  await expect(page.locator("#sustainability")).toBeVisible();
  expect(await context.cookies()).toEqual([]);
  await page.getByRole("link", { name: "Explore Repository Intelligence" }).click();
  await expect(page.locator("#oi-dashboard-title")).toBeVisible();
});
