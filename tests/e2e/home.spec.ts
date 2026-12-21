import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/en");
});

test("the price comparison starts with the sample payment and follows the slider", async ({
  page,
}) => {
  const table = page.getByRole("table", { name: /What your supplier receives/ });
  const slider = page.getByRole("slider", { name: "You send" });

  await expect(slider).toHaveAttribute("aria-valuetext", "IDR 412,500,000");
  await expect(table).toContainText("IDR 2,062,500");
  await expect(table).toContainText("CNY 182,417");
  await expect(table).toContainText("CNY 179,586");
  await expect(page.getByText("Your supplier receives CNY 2,831 more.")).toBeVisible();

  await slider.focus();
  await page.keyboard.press("Home");
  await expect(slider).toHaveAttribute("aria-valuetext", "IDR 50,000,000");
  await expect(page.getByText("Your supplier receives CNY 477 more.")).toBeVisible();

  await page.keyboard.press("End");
  await expect(slider).toHaveAttribute("aria-valuetext", "IDR 2,000,000,000");
  await expect(page.getByText("Your supplier receives CNY 13,137 more.")).toBeVisible();
});

test("the payment can be approved and the approval undone", async ({ page }) => {
  await expect(page.getByText("Waiting for you")).toBeVisible();
  await page.getByRole("button", { name: "Approve payment" }).click();
  await expect(page.getByText("Waiting for you")).toHaveCount(0);
  await page.getByRole("button", { name: "Undo approval" }).click();
  await expect(page.getByText("Waiting for you")).toBeVisible();
});

test("only one answer is open at a time", async ({ page }) => {
  const first = page.getByText("No. They receive the money");
  const last = page.getByText("Yes. Upload a spreadsheet");
  await expect(first).toBeVisible();
  await page.getByText("Can I pay many suppliers at once?").click();
  await expect(last).toBeVisible();
  await expect(first).toBeHidden();
});

for (const width of [360, 390, 768, 1024, 1440, 1920]) {
  test(`nothing scrolls sideways at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
}
