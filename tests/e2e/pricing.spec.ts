import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/en/pricing");
});

test("the monthly cost follows both sliders, by keyboard", async ({ page }) => {
  const count = page.getByRole("slider", { name: "Payments each month" });
  const average = page.getByRole("slider", { name: "Average payment" });
  const cost = page.locator("main [aria-live=polite]");

  await expect(count).toHaveAttribute("aria-valuetext", "12 payments");
  await expect(average).toHaveAttribute("aria-valuetext", "IDR 150,000,000");
  await expect(cost).toHaveText("IDR 9,000,000");

  await count.press("Home");
  await average.press("Home");
  await expect(count).toHaveAttribute("aria-valuetext", "1 payment");
  await expect(cost).toHaveText("IDR 50,000");

  await count.press("End");
  await average.press("End");
  await expect(count).toHaveAttribute("aria-valuetext", "60 payments");
  await expect(cost).toHaveText("IDR 300,000,000");
  await expect(page.getByText("IDR 60,000,000,000")).toBeVisible();
});

test("the worked invoice adds up to the sample payment on Home", async ({ page }) => {
  const invoice = page.locator("dl").filter({ hasText: "Left to convert" });
  for (const value of [
    "IDR 412,500,000",
    "- IDR 2,062,500",
    "IDR 410,437,500",
    "IDR 2,250",
    "CNY 182,417",
  ]) {
    await expect(invoice.getByText(value, { exact: true })).toBeVisible();
  }
});

for (const width of [320, 360, 390, 768, 1024, 1440, 1920]) {
  test(`pricing: the largest amounts fit at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    const count = page.getByRole("slider", { name: "Payments each month" });
    const average = page.getByRole("slider", { name: "Average payment" });
    const cost = page.locator("main [aria-live=polite]");
    const gapBetweenSliders = async () =>
      (await average.boundingBox())!.y - (await count.boundingBox())!.y;
    const costHeight = async () => (await cost.boundingBox())!.height;
    const before = { gap: await gapBetweenSliders(), cost: await costHeight() };

    await count.press("End");
    await average.press("End");
    await expect(cost).toHaveText("IDR 300,000,000");
    // A longer amount must not wrap, or the slider would move while it is dragged.
    expect(await gapBetweenSliders()).toBe(before.gap);
    expect(await costHeight()).toBe(before.cost);
    for (const amount of ["IDR 1,000,000,000", "IDR 300,000,000"]) {
      const lines = await page.getByText(amount, { exact: true }).evaluate((element) => {
        const lineHeight = parseFloat(getComputedStyle(element).lineHeight);
        return Math.round(element.clientHeight / lineHeight);
      });
      expect(lines).toBe(1);
    }

    const { pageOverflow, clipped } = await page.evaluate(() => ({
      pageOverflow: document.documentElement.scrollWidth - window.innerWidth,
      clipped: [...document.querySelectorAll("main p, main dl > div")]
        .filter((element) => element.scrollWidth > element.clientWidth)
        .map((element) => element.textContent),
    }));
    expect(pageOverflow).toBeLessThanOrEqual(0);
    expect(clipped).toEqual([]);
  });
}
