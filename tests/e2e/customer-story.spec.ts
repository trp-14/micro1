import { expect, test } from "@playwright/test";

const before = "9.5 hours a week on supplier payments";
const withArus = "2 hours a week on supplier payments";
const fictionalNote = /The company and its numbers are fictional/;

test("the switch compares both weeks, by keyboard", async ({ page }) => {
  await page.goto("/en/customer-story");
  const main = page.getByRole("main");
  const group = main.getByRole("group", { name: "Compare the week" });
  const beforeButton = group.getByRole("button", { name: "Before" });
  const arusButton = group.getByRole("button", { name: "With Arus" });
  const friday = main.getByRole("listitem").filter({ hasText: "Friday" });
  const tuesday = main.getByRole("listitem").filter({ hasText: "Tuesday" });

  await expect(main.getByText(before)).toBeVisible();
  await expect(beforeButton).toHaveAttribute("aria-pressed", "true");
  await expect(friday).toContainText("4 hours. Match bank slips to invoices");

  await beforeButton.focus();
  await page.keyboard.press("Tab");
  await expect(arusButton).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(main.getByText(withArus)).toBeVisible();
  await expect(arusButton).toHaveAttribute("aria-pressed", "true");
  await expect(beforeButton).toHaveAttribute("aria-pressed", "false");
  await expect(friday).toContainText("1 hour. Review and export");
  await expect(tuesday).toHaveText("TuesdayNothing to do");

  await beforeButton.press("Space");
  await expect(main.getByText(before)).toBeVisible();
});

test("the fictional note is on the first screen, on desktop and phone", async ({
  page,
}) => {
  for (const viewport of [
    { width: 1440, height: 900 },
    { width: 390, height: 844 },
  ]) {
    await page.setViewportSize(viewport);
    await page.goto("/en/customer-story");
    await expect(page.getByText(fictionalNote)).toBeInViewport({ ratio: 1 });
  }
});

for (const width of [320, 360, 390, 768, 1024, 1440, 1920]) {
  test(`customer story: the switch stays put and nothing scrolls sideways at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/en/customer-story");
    const group = page.getByRole("group", { name: "Compare the week" });
    const start = await group.boundingBox();
    await group.getByRole("button", { name: "With Arus" }).click();
    await expect(page.getByText(withArus)).toBeVisible();
    expect(await group.boundingBox()).toEqual(start);

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
}

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("both weeks are shown and the switch is hidden", async ({ page }) => {
    await page.goto("/en/customer-story");
    const main = page.getByRole("main");
    await expect(
      main.getByRole("paragraph").filter({ hasText: /^Before$/ }),
    ).toBeVisible();
    await expect(main.getByText(before)).toBeVisible();
    // Playwright's text search skips <noscript>, so this looks inside it directly.
    const secondWeek = main.locator("noscript p");
    await expect(secondWeek).toHaveText(["With Arus", withArus]);
    await expect(secondWeek.last()).toBeVisible();
    await expect(page.getByRole("group", { name: "Compare the week" })).toHaveCount(0);
  });
});
