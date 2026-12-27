import { defineConfig, devices, type LaunchOptions } from "@playwright/test";

const port = 3100;

const browsers = [
  { name: "chromium", device: "Desktop Chrome" },
  { name: "firefox", device: "Desktop Firefox" },
  // The engine of Safari.
  { name: "webkit", device: "Desktop Safari" },
];

// Lets each browser draw 3D without a graphics card. WebKit does so by itself.
const software3D: Record<string, LaunchOptions> = {
  chromium: { args: ["--enable-unsafe-swiftshader"] },
  firefox: { firefoxUserPrefs: { "webgl.force-enabled": true } },
};

// Tests run against the production build, so run `npm run build` first.
export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: [
    ["list"],
    ["html", { open: "never" }],
    // Shows each error on the page of the GitHub run.
    ...(process.env.CI ? [["github"] as const] : []),
  ],
  use: {
    baseURL: `http://localhost:${port}`,
    trace: "retain-on-failure",
  },
  projects: [
    ...browsers.map(({ name, device }) => ({
      name,
      testIgnore: "**/scroll-story-3d.spec.ts",
      use: { ...devices[device] },
    })),
    // Run last, because drawing 3D without a graphics card keeps a computer busy.
    ...browsers.map(({ name, device }) => ({
      name: `${name}-3d`,
      testMatch: "**/scroll-story-3d.spec.ts",
      dependencies: browsers.map((browser) => browser.name),
      use: {
        ...devices[device],
        launchOptions: software3D[name],
      },
    })),
  ],
  webServer: {
    command: `npm run start -- --port ${port}`,
    url: `http://localhost:${port}/en`,
    reuseExistingServer: false,
  },
});
