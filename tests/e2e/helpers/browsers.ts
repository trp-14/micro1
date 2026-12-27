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

/** Only Chromium reports layout shifts. Elsewhere, a test that counts them would always pass. */
export function needsLayoutShiftReports(browserName: string) {
  test.skip(browserName !== "chromium", "Only Chromium reports layout shifts");
}
