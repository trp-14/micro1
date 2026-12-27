import { expect, test, type Locator, type Page } from "@playwright/test";

/**
 * Presses Tab and expects to land on a link. Safari's Tab key skips links by default, and
 * no key reaches them in Playwright's WebKit on Windows, so there the link gets focus directly.
 */
export async function tabToLink(page: Page, link: Locator) {
  const isWebKit = page.context().browser()?.browserType().name() === "webkit";
  if (isWebKit) await link.focus();
  else await page.keyboard.press("Tab");
  await expect(link).toBeFocused();
}

/**
 * For tests that really draw in 3D. Firefox on Linux may have no WebGL without a graphics
 * card, so there they are skipped. Other browsers must always be able to draw.
 */
export async function needsWebGL(page: Page, browserName: string) {
  if (browserName !== "firefox") return;
  const canDraw = await page.evaluate(
    () => document.createElement("canvas").getContext("webgl2") !== null,
  );
  test.skip(!canDraw, "This Firefox has no WebGL");
}

/** Only Chromium reports layout shifts. Elsewhere, a test that counts them would always pass. */
export function needsLayoutShiftReports(browserName: string) {
  test.skip(browserName !== "chromium", "Only Chromium reports layout shifts");
}
