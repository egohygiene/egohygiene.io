import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:4352";
export default defineConfig({
  testMatch: "knowledge.spec.ts",
  outputDir: "../../test-results/knowledge-review",
  workers: 1,
  retries: 0,
  use: { baseURL, serviceWorkers: "block" },
  projects: ["chromium", "firefox", "webkit"].map((name) => ({
    name,
    use: { browserName: name as "chromium" | "firefox" | "webkit" },
  })),
  webServer: {
    gracefulShutdown: { signal: "SIGTERM", timeout: 5000 },
    command: "node serve.mjs",
    url: baseURL,
    reuseExistingServer: false,
  },
});
