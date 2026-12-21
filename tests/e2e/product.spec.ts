import { expect, test } from "@playwright/test";

const steps = [
  { name: "Create", panel: "New payment" },
  { name: "Approve", panel: "Two approvals needed" },
  { name: "Follow", panel: "Payment to Shenzhen" },
  { name: "Close the month", panel: "December payments" },
];

test("each step works by keyboard and shows only its own panel", async ({ page }) => {
  await page.goto("/en/product");
  const main = page.getByRole("main");
  await main.getByRole("button", { name: /^Create/ }).focus();

  for (const [index, step] of steps.entries()) {
    if (index > 0) await page.keyboard.press("Tab");
    const button = main.getByRole("button", { name: new RegExp(`^${step.name}`) });
    await expect(button).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(button).toHaveAttribute("aria-current", "step");
    await expect(main.locator("[aria-current=step]")).toHaveCount(1);

    // getByRole finds only what screen readers can reach.
    for (const other of steps) {
      await expect(main.getByRole("heading", { name: other.panel })).toHaveCount(
        other === step ? 1 : 0,
      );
    }
  }
});

test("the text of a closed step is not read out", async ({ page }) => {
  await page.goto("/en/product");
  const approve = page.getByRole("main").getByRole("button", { name: /^Approve/ });
  await expect(approve).toHaveAccessibleName("Approve");
  await approve.click();
  await expect(approve).toHaveAccessibleName(/wait for a second person/);
});

test("changing steps does not move the rest of the page", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/en/product");
  const next = page.getByRole("heading", { name: "Your supplier can follow it too" });
  const before = await next.boundingBox();
  for (const { name } of steps) {
    await page
      .getByRole("main")
      .getByRole("button", { name: new RegExp(`^${name}`) })
      .click();
    await page.waitForTimeout(500);
    expect((await next.boundingBox())?.y).toBe(before?.y);
  }
});

for (const width of [360, 390, 768, 1024, 1440, 1920]) {
  test(`product: nothing scrolls sideways at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/en/product");
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
}

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("every step and panel is shown", async ({ page }) => {
    await page.goto("/en/product");
    for (const { panel } of steps) {
      await expect(page.getByRole("heading", { name: panel })).toBeVisible();
    }
  });
});
