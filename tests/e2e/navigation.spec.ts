import { expect, test, type Page } from "@playwright/test";

const menuPages = [
  { name: "Product", path: "/en/product" },
  { name: "Pricing", path: "/en/pricing" },
  { name: "Customer story", path: "/en/customer-story" },
];

test.describe("desktop header", () => {
  test("links to every page and marks the current one", async ({ page }) => {
    await page.goto("/en");
    const menu = page.getByRole("navigation", { name: "Main" });
    await expect(menu.locator("[aria-current]")).toHaveCount(0);

    for (const { name, path } of menuPages) {
      await menu.getByRole("link", { name }).click();
      await expect(page).toHaveURL(path);
      await expect(menu.locator("[aria-current=page]")).toHaveText(name);
    }

    await menu.getByRole("link", { name: "Book a demo" }).click();
    await expect(page).toHaveURL("/en/demo");
    await page.getByRole("link", { name: "Arus home" }).click();
    await expect(page).toHaveURL("/en");
  });

  test("the skip link is the first stop and moves focus to the content", async ({
    page,
  }) => {
    await page.goto("/en");
    await page.keyboard.press("Tab");
    const skipLink = page.getByRole("link", { name: "Skip to content" });
    await expect(skipLink).toBeFocused();
    await expect(skipLink).toBeInViewport();

    await page.keyboard.press("Enter");
    await expect(page.getByRole("main")).toBeFocused();
  });

  test("the footer invites visitors to book a demo", async ({ page }) => {
    await page.goto("/en/pricing");
    await page
      .getByRole("region", { name: "Book a demo" })
      .getByRole("link", { name: "Book a demo" })
      .click();
    await expect(page).toHaveURL("/en/demo");
  });
});

test.describe("phone menu", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true });

  const openButton = (page: Page) => page.getByRole("button", { name: "Menu" });
  const closeButton = (page: Page) => page.getByRole("button", { name: "Close" });
  const productLink = (page: Page) =>
    page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Product" });

  test("opens and closes with the mouse", async ({ page }) => {
    await page.goto("/en");
    await expect(productLink(page)).toBeHidden();
    await openButton(page).click();
    await expect(productLink(page)).toBeVisible();
    await expect(closeButton(page)).toHaveAttribute("aria-expanded", "true");
    await closeButton(page).click();
    await expect(productLink(page)).toBeHidden();
  });

  test("works by touch and closes after choosing a page", async ({ page }) => {
    await page.goto("/en");
    await openButton(page).tap();
    await productLink(page).tap();
    await expect(page).toHaveURL("/en/product");
    await expect(openButton(page)).toHaveAttribute("aria-expanded", "false");
  });

  test("works by keyboard and Escape returns focus to the button", async ({ page }) => {
    await page.goto("/en");
    await openButton(page).focus();
    await page.keyboard.press("Tab");
    // While the menu is closed, its links are skipped and focus leaves the header.
    const isInHeader = await page.evaluate(
      () => document.activeElement?.closest("header") !== null,
    );
    expect(isInHeader).toBe(false);

    await openButton(page).focus();
    await page.keyboard.press("Enter");
    await page.keyboard.press("Tab");
    await expect(productLink(page)).toBeFocused();

    await page.keyboard.press("Escape");
    await expect(openButton(page)).toBeFocused();
    await expect(productLink(page)).toBeHidden();
  });
});

test.describe("without JavaScript", () => {
  test.use({ viewport: { width: 390, height: 844 }, javaScriptEnabled: false });

  test("the phone menu links are always shown", async ({ page }) => {
    await page.goto("/en");
    await expect(page.getByRole("button", { name: "Menu" })).toBeHidden();
    await page
      .getByRole("navigation", { name: "Main" })
      .getByRole("link", { name: "Pricing" })
      .click();
    await expect(page).toHaveURL("/en/pricing");
  });
});
