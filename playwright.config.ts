import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: false,
  workers: 2,
  timeout: 45000,
  expect: { timeout: 8000 },
  reporter: "list",
  use: { baseURL: "http://localhost:3000", headless: true, trace: "retain-on-failure" },
  webServer: {
    command: "npm run dev -- -H 0.0.0.0",
    url: "http://localhost:3000",
    reuseExistingServer: true,
  },
});