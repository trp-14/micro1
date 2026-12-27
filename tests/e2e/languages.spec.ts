import { expect, test, type Page } from "@playwright/test";

const pages = ["", "/product", "/pricing", "/customer-story"];

const switchTo = (page: Page, name: "Indonesia" | "English") =>
  page.getByRole("navigation").getByRole("link", { name, exact: true });

for (const path of pages) {
  test(`the language link keeps the visitor on ${path || "Home"}`, async ({ page }) => {
    await page.goto(`/en${path}`);
    const englishHeading = await page.getByRole("heading", { level: 1 }).innerText();

    await switchTo(page, "Indonesia").click();
    await expect(page).toHaveURL(`/id${path}`);
    await expect(page.locator("html")).toHaveAttribute("lang", "id");
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    await expect(page.getByRole("heading", { level: 1 })).not.toHaveText(englishHeading);

    await switchTo(page, "English").click();
    await expect(page).toHaveURL(`/en${path}`);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(englishHeading);
  });
}

test("Indonesian pages link to each other", async ({ page }) => {
  await page.goto("/id");
  const menu = page.getByRole("navigation", { name: "Utama" });
  await menu.getByRole("link", { name: "Harga" }).click();
  await expect(page).toHaveURL("/id/pricing");
  await menu.getByRole("link", { name: "Jadwalkan demo" }).click();
  await expect(page).toHaveURL("/id/demo");
  await page.getByRole("link", { name: "Kembali ke beranda" }).click();
  await expect(page).toHaveURL("/id");
});

test("every link inside the Indonesian site stays in Indonesian", async ({ page }) => {
  for (const path of [...pages, "/demo"]) {
    await page.goto(`/id${path}`);
    const strays = await page
      .locator("a[href^='/']:not([hreflang])")
      .evaluateAll((links) =>
        links
          .map((link) => link.getAttribute("href")!)
          .filter((href) => !/^\/id(\/|$)/.test(href)),
      );
    expect(strays).toEqual([]);
  }
});

test("calculated amounts use Indonesian separators", async ({ page }) => {
  await page.goto("/id");
  await expect(page.getByRole("slider", { name: "Anda kirim" })).toHaveAttribute(
    "aria-valuetext",
    "IDR 412.500.000",
  );
  await expect(
    page.getByText("Pemasok Anda menerima CNY 2.831 lebih banyak."),
  ).toBeVisible();
  await page.goto("/id/customer-story");
  await expect(page.getByText("9,5 jam seminggu untuk pembayaran pemasok")).toBeVisible();
});

test("the demo form answers in Indonesian", async ({ page }) => {
  await page.goto("/id/demo", { waitUntil: "networkidle" });
  const submit = page.getByRole("button", { name: "Jadwalkan demo" });
  const name = page.getByRole("textbox", { name: "Nama lengkap" });
  await submit.click();
  await expect(name).toHaveAccessibleDescription(/^Isi nama Anda/);

  await name.fill("Rina Hartono");
  await page.getByRole("textbox", { name: "Email kantor" }).fill("rina@example.com");
  await submit.click();
  await expect(
    page.getByRole("heading", { name: "Demo sudah diminta, Rina" }),
  ).toBeVisible();
});

for (const width of [320, 360, 390, 761, 768, 1024, 1440, 1920]) {
  test(`Indonesian pages fit at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const path of [...pages, "/demo"]) {
      await page.goto(`/id${path}`);
      await page.evaluate(() => document.fonts.ready);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      expect(overflow, `/id${path}`).toBeLessThanOrEqual(0);
    }
  });
}

for (const lang of ["en", "id"]) {
  test(`the ${lang} header stays on one line on small desktops`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`/${lang}`);
    const headerHeight = async () =>
      (await page.locator("header").first().boundingBox())!.height;
    const wide = await headerHeight();
    await page.setViewportSize({ width: 761, height: 900 });
    expect(await headerHeight()).toBe(wide);
  });
}

test.describe("on a phone", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true });

  test("the menu switches the language and closes", async ({ page }) => {
    await page.goto("/en/pricing");
    await page.getByRole("button", { name: "Menu" }).tap();
    await switchTo(page, "Indonesia").tap();
    await expect(page).toHaveURL("/id/pricing");
    await expect(page.getByRole("button", { name: "Menu" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
  });
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("the language link still works", async ({ page }) => {
    await page.goto("/en/product");
    await switchTo(page, "Indonesia").click();
    await expect(page).toHaveURL("/id/product");
    await expect(page.locator("html")).toHaveAttribute("lang", "id");
  });
});
