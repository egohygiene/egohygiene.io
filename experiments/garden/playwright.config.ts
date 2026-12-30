import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:4338/garden";
export default defineConfig({
  testMatch: "garden.spec.ts",
  outputDir: "../../test-results/garden",
  workers: 1,
  retries: 0,
  use: { baseURL, serviceWorkers: "block" },
  projects: ["chromium", "firefox", "webkit"].map((name) => ({
    name,
    use: { browserName: name as "chromium" | "firefox" | "webkit" },
  })),
  webServer: {
    gracefulShutdown: { signal: "SIGTERM", timeout: 5000 },
    command: "node ../../scripts/review-garden.mts serve",
    url: baseURL,
    reuseExistingServer: false,
  },
});
