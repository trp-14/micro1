import { expect, test, type Page } from "@playwright/test";
import { needsLayoutShiftReports } from "./helpers/browsers";

const stage = (page: Page, name: string) =>
  page.getByRole("listitem").getByRole("button", { name: new RegExp(`^${name}`) });
const marker = (page: Page) => page.getByTestId("payment-marker");
const transform = (page: Page) =>
  marker(page).evaluate((element) => element.style.transform);
const announcement = (page: Page) => page.locator("ol + [aria-live=polite]");

/** The first play begins once the page can react to clicks. */
const waitForStart = (page: Page) =>
  expect(stage(page, "Sent")).toHaveAttribute("aria-current", "step");

test("plays once from Sent to Paid out, without speaking", async ({ page }) => {
  await page.goto("/en");
  await expect(stage(page, "Sent")).toHaveAttribute("aria-current", "step");
  await expect(stage(page, "Rate locked")).toHaveAttribute("aria-current", "step");
  await expect(stage(page, "Checks passed")).toHaveAttribute("aria-current", "step");
  await expect(stage(page, "Paid out")).toHaveAttribute("aria-current", "step");
  await expect(announcement(page)).toHaveText("");

  const end = await transform(page);
  await page.waitForTimeout(500);
  expect(await transform(page)).toBe(end);
});

test("choosing a stage moves the payment there and says so", async ({ page }) => {
  await page.goto("/en");
  await waitForStart(page);
  await stage(page, "Rate locked").click();
  await expect(stage(page, "Rate locked")).toHaveAttribute("aria-current", "step");
  await expect(marker(page)).toHaveText("Rate locked");
  await expect(announcement(page)).toHaveText(
    "Rate locked, 09:03. CNY 182,417 confirmed.",
  );

  await stage(page, "Sent").focus();
  await page.keyboard.press("Enter");
  await expect(stage(page, "Sent")).toHaveAttribute("aria-current", "step");
});

test("replay starts again from Sent", async ({ page }) => {
  await page.goto("/en");
  await waitForStart(page);
  await stage(page, "Paid out").click();
  await expect(stage(page, "Paid out")).toHaveAttribute("aria-current", "step");
  await page.getByRole("button", { name: "Replay the payment" }).click();
  await expect(stage(page, "Sent")).toHaveAttribute("aria-current", "step");
  await expect(stage(page, "Paid out")).toHaveAttribute("aria-current", "step", {
    timeout: 10_000,
  });
});

test("waits while the map is off screen", async ({ page }) => {
  await page.goto("/en");
  await expect(stage(page, "Sent")).toHaveAttribute("aria-current", "step");
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(300);
  const paused = await transform(page);
  await page.waitForTimeout(1000);
  expect(await transform(page)).toBe(paused);

  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(stage(page, "Paid out")).toHaveAttribute("aria-current", "step", {
    timeout: 10_000,
  });
});

test("waits while the tab is hidden", async ({ page }) => {
  await page.goto("/en");
  await expect(stage(page, "Sent")).toHaveAttribute("aria-current", "step");
  const setHidden = (hidden: boolean) =>
    page.evaluate((value) => {
      Object.defineProperty(document, "hidden", { value, configurable: true });
      document.dispatchEvent(new Event("visibilitychange"));
    }, hidden);

  await setHidden(true);
  const paused = await transform(page);
  await page.waitForTimeout(1000);
  expect(await transform(page)).toBe(paused);

  await setHidden(false);
  await expect(stage(page, "Paid out")).toHaveAttribute("aria-current", "step", {
    timeout: 10_000,
  });
});

test("nothing shifts while it plays, even when the font arrives late", async ({
  page,
  browserName,
}) => {
  needsLayoutShiftReports(browserName);
  await page.route(/\.woff2/, async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    await route.continue();
  });
  await page.addInitScript(() => {
    const store = window as unknown as { layoutShift: number };
    store.layoutShift = 0;
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        store.layoutShift += (entry as unknown as { value: number }).value;
      }
    }).observe({ type: "layout-shift", buffered: true });
  });
  await page.goto("/en");
  await expect(stage(page, "Checks passed")).toHaveAttribute("aria-current", "step");
  await expect(stage(page, "Paid out")).toHaveAttribute("aria-current", "step");
  const shift = await page.evaluate(
    () => (window as unknown as { layoutShift: number }).layoutShift,
  );
  expect(shift).toBeLessThan(0.01);
});

test.describe("with reduced motion", () => {
  test.use({ contextOptions: { reducedMotion: "reduce" } });

  test("shows the final state and changes stage at once", async ({ page }) => {
    await page.goto("/en");
    const end = await transform(page);
    await page.waitForTimeout(700);
    expect(await transform(page)).toBe(end);
    await expect(stage(page, "Paid out")).toHaveAttribute("aria-current", "step");

    await stage(page, "Sent").click();
    const start = await transform(page);
    expect(start).not.toBe(end);
    await expect(stage(page, "Sent")).toHaveAttribute("aria-current", "step");
    await page.waitForTimeout(300);
    expect(await transform(page)).toBe(start);
  });
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("shows the finished payment and no replay button", async ({ page }) => {
    await page.goto("/en");
    await expect(marker(page)).toHaveText("Paid out");
    await expect(page.getByText("Replay the payment")).toBeHidden();
  });
});
