import { expect, test, type Page } from "@playwright/test";

const nameError = "Enter your name so we know who to ask for.";
const emailError = "Enter a full email address, like name@company.com.";

const nameField = (page: Page) => page.getByRole("textbox", { name: "Full name" });
const emailField = (page: Page) => page.getByRole("textbox", { name: "Work email" });
const volumeField = (page: Page) =>
  page.getByRole("combobox", { name: "Overseas payments each month" });
const submitButton = (page: Page) => page.getByRole("button", { name: "Book a demo" });
const isFormPost = (request: { method(): string }) => request.method() === "POST";

async function fillForm(page: Page) {
  await nameField(page).fill("Rina Hartono");
  await emailField(page).fill("rina@example.com");
  await volumeField(page).selectOption("6 to 20");
}

test("an empty form shows both errors and sends nothing", async ({ page }) => {
  let posts = 0;
  page.on("request", (request) => {
    if (isFormPost(request)) posts++;
  });
  await page.goto("/en/demo", { waitUntil: "networkidle" });
  await submitButton(page).click();

  await expect(nameField(page)).toBeFocused();
  await expect(nameField(page)).toHaveAttribute("aria-invalid", "true");
  await expect(nameField(page)).toHaveAccessibleDescription(nameError);
  await expect(emailField(page)).toHaveAccessibleDescription(emailError);
  expect(posts).toBe(0);
});

test("an invalid email is the only error, and goes away once corrected", async ({
  page,
}) => {
  await page.goto("/en/demo", { waitUntil: "networkidle" });
  await nameField(page).fill("Rina Hartono");
  await emailField(page).fill("rina@example");
  await submitButton(page).click();

  await expect(emailField(page)).toBeFocused();
  await expect(page.getByText(emailError)).toBeVisible();
  await expect(page.getByText(nameError)).toHaveCount(0);

  await page.keyboard.type(".com");
  await expect(page.getByText(emailError)).toHaveCount(0);
  await expect(emailField(page)).toHaveAttribute("aria-invalid", "false");
});

test("a failed request keeps the answers and can be sent again", async ({ page }) => {
  await page.goto("/en/demo", { waitUntil: "networkidle" });
  await page.route("**/en/demo", (route) =>
    isFormPost(route.request()) ? route.abort() : route.continue(),
  );
  await fillForm(page);
  await submitButton(page).click();

  await expect(page.getByRole("main").getByRole("alert")).toContainText(
    "The request didn't go through",
  );
  await expect(nameField(page)).toHaveValue("Rina Hartono");
  await expect(emailField(page)).toHaveValue("rina@example.com");
  await expect(volumeField(page)).toHaveValue("6-20");
  await expect(submitButton(page)).toBeFocused();

  await page.unroute("**/en/demo");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("heading", { name: "Demo requested, Rina" })).toBeVisible();
});

test("a visitor who goes offline before using the form keeps the answers", async ({
  page,
  context,
}) => {
  await page.goto("/en/demo", { waitUntil: "networkidle" });
  await context.setOffline(true);
  await fillForm(page);
  await submitButton(page).click();
  await expect(page.getByRole("main").getByRole("alert")).toBeVisible();
  await expect(nameField(page)).toHaveValue("Rina Hartono");

  await context.setOffline(false);
  await submitButton(page).click();
  await expect(page.getByRole("heading", { name: "Demo requested, Rina" })).toBeVisible();
});

test("a valid request shows sending, then success, then starts again", async ({
  page,
}) => {
  await page.goto("/en/demo", { waitUntil: "networkidle" });
  await fillForm(page);
  await emailField(page).press("Enter");

  const status = page.getByRole("main").getByRole("status");
  await expect(status).toHaveText("Sending your request");
  await expect(status).toBeFocused();

  await expect(page.getByRole("heading", { name: "Demo requested, Rina" })).toBeVisible();
  await expect(status).toContainText("nothing was sent");
  await expect(status).toBeFocused();

  await page.getByRole("button", { name: "Start again" }).click();
  await expect(nameField(page)).toBeFocused();
  await expect(nameField(page)).toHaveValue("");
  await expect(emailField(page)).toHaveValue("");
  await expect(volumeField(page)).toHaveValue("1-5");
});

test("answers typed before JavaScript loads are kept", async ({ page }) => {
  let release = () => {};
  const released = new Promise<void>((resolve) => (release = resolve));
  await page.route("**/*.js", async (route) => {
    await released;
    await route.continue();
  });
  await page.goto("/en/demo", { waitUntil: "commit" });
  await fillForm(page);
  release();
  await page.waitForLoadState("networkidle");

  await expect(nameField(page)).toHaveValue("Rina Hartono");
  await submitButton(page).click();
  await expect(page.getByRole("heading", { name: "Demo requested, Rina" })).toBeVisible();
});

test("the spam trap cannot be reached by keyboard or screen reader", async ({ page }) => {
  await page.goto("/en/demo");
  await expect(page.getByRole("textbox")).toHaveCount(2);
  await volumeField(page).focus();
  await page.keyboard.press("Tab");
  await expect(submitButton(page)).toBeFocused();
});

for (const width of [320, 360, 390, 768, 1024, 1440, 1920]) {
  test(`demo: every state fits at ${width}px`, async ({ page }) => {
    const expectToFit = async () =>
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth - window.innerWidth,
        ),
      ).toBeLessThanOrEqual(0);

    await page.setViewportSize({ width, height: 900 });
    await page.goto("/en/demo", { waitUntil: "networkidle" });
    if (width <= 760) {
      const heading = await page.getByRole("heading", { level: 1 }).boundingBox();
      const form = await page.locator("form").boundingBox();
      expect(form!.y).toBeGreaterThan(heading!.y + heading!.height);
    }

    await submitButton(page).click();
    await expect(page.getByText(nameError)).toBeVisible();
    await expectToFit();

    await nameField(page).fill("A".repeat(100));
    await emailField(page).fill("rina@example.com");
    // Holds the answer back, so the sending state lasts until it has been checked.
    let release = () => {};
    const released = new Promise<void>((resolve) => (release = resolve));
    await page.route("**/en/demo", async (route) => {
      if (isFormPost(route.request())) await released;
      await route.continue();
    });
    await submitButton(page).click();
    await expect(page.getByText("Sending your request")).toBeInViewport();
    await expectToFit();
    release();
    await expect(page.getByRole("heading", { name: /^Demo requested/ })).toBeInViewport();
    await expectToFit();
  });
}

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  // Security software such as Symantec can cut the connection when a plain form post holds
  // React's hidden fields. DemoRequestPanel.test.ts checks the same answers everywhere.
  test.skip(!process.env.CI, "Runs in CI only, because security software may block it");

  test("the server checks the form and answers", async ({ page }) => {
    await page.goto("/en/demo");
    await nameField(page).fill("Rina Hartono");
    await submitButton(page).click();
    await expect(emailField(page)).toHaveAccessibleDescription(emailError);
    await expect(page.getByText(nameError)).toHaveCount(0);
    await expect(nameField(page)).toHaveValue("Rina Hartono");

    await emailField(page).fill("rina@example.com");
    await submitButton(page).click();
    await expect(
      page.getByRole("heading", { name: "Demo requested, Rina" }),
    ).toBeVisible();
    await expect(page.getByRole("button", { name: "Start again" })).toHaveCount(0);
  });
});
