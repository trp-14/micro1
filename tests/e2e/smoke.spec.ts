import { expect, test } from "@playwright/test";

test("the root address opens the English home page", async ({ page }) => {
  const problems: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") problems.push(message.text());
  });
  page.on("pageerror", (error) => problems.push(error.message));

  await page.goto("/");

  await expect(page).toHaveURL(/\/en$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  expect(problems).toEqual([]);
});

test("a language that is not published returns 404", async ({ request }) => {
  const response = await request.get("/fr");
  expect(response.status()).toBe(404);
});

test("the styleguide is not available in production", async ({ request }) => {
  const response = await request.get("/styleguide");
  expect(response.status()).toBe(404);
});
