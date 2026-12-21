import { defineConfig, devices } from "@playwright/test";

const port = 3100;

// Tests run against the production build, so run `npm run build` first.
export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: `http://localhost:${port}`,
    trace: "retain-on-failure",
  },
  // Firefox and WebKit are added in Step 19.
  projects: [
    {
      name: "chromium",
      testIgnore: "**/scroll-story-3d.spec.ts",
      use: { ...devices["Desktop Chrome"] },
    },
    // Runs last and alone, because drawing 3D without a graphics card keeps a computer busy.
    {
      name: "chromium-3d",
      testMatch: "**/scroll-story-3d.spec.ts",
      dependencies: ["chromium"],
      use: { ...devices["Desktop Chrome"] },
    },
  ],
  webServer: {
    command: `npm run start -- --port ${port}`,
    url: `http://localhost:${port}/en`,
    reuseExistingServer: false,
  },
});
