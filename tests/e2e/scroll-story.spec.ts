import { expect, test, type Page } from "@playwright/test";

const chapters = [
  { status: "Approved", heading: "Two people approve it" },
  { status: "Rate held", heading: "The rate is held" },
  { status: "Checked", heading: "The details are checked" },
  { status: "Paid out", heading: "The supplier is paid" },
];

const story = (page: Page) => page.getByRole("region", { name: "Follow one payment" });
const controls = (page: Page) => page.getByRole("group", { name: "Chapters" });
const current = (page: Page) => controls(page).locator("[aria-current=step]");
const marker = (page: Page) => page.getByTestId("story-marker");
const skipLink = (page: Page) => page.getByRole("link", { name: "Skip this story" });

/** Scrolls until the story has just pinned. */
async function reachStory(page: Page) {
  await story(page).evaluate((element) =>
    window.scrollTo(0, element.getBoundingClientRect().top + window.scrollY + 2),
  );
  await expect(current(page)).toHaveText("Approved");
}

/** How far the top of the pinned screen is from the top of the window. */
const pinnedTop = (page: Page) =>
  story(page).evaluate((element) =>
    Math.round(element.firstElementChild!.firstElementChild!.getBoundingClientRect().top),
  );

async function expectStillVersion(page: Page) {
  await story(page).scrollIntoViewIfNeeded();
  await expect(controls(page)).toBeHidden();
  await expect(skipLink(page)).toBeHidden();
  await expect(marker(page)).toBeHidden();
  for (const { heading } of chapters) {
    const chapter = page.getByRole("listitem").filter({ hasText: heading });
    await expect(chapter).toBeVisible();
    await expect(chapter).toHaveCSS("opacity", "1");
  }
}

test("the mouse wheel moves the payment forward and back while pinned", async ({
  page,
}) => {
  await page.goto("/en");
  await reachStory(page);
  await page.mouse.move(640, 400);

  for (const { status } of chapters.slice(1)) {
    for (
      let turn = 0;
      turn < 20 && (await current(page).textContent()) !== status;
      turn++
    ) {
      await page.mouse.wheel(0, 120);
      await page.waitForTimeout(80);
    }
    await expect(current(page)).toHaveText(status);
    await expect(marker(page)).toHaveText(status);
    expect(await pinnedTop(page)).toBe(0);
  }

  await reachStory(page);
  await expect(marker(page)).toHaveText("Approved");
});

test("the keyboard scrolls the story, and chapter buttons jump to a chapter", async ({
  page,
}) => {
  await page.goto("/en");
  await reachStory(page);
  await page.keyboard.press("PageDown");
  await expect(current(page)).toHaveText("Rate held");

  await controls(page).getByRole("button", { name: "Checked" }).focus();
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  await expect(current(page)).toHaveText("Paid out");
  expect(await pinnedTop(page)).toBe(0);

  await controls(page).getByRole("button", { name: "Approved" }).press("Enter");
  await expect(current(page)).toHaveText("Approved");
  expect(await pinnedTop(page)).toBe(0);
});

test("the skip link goes to the next section, and Tab continues from there", async ({
  page,
}) => {
  await page.goto("/en");
  await reachStory(page);
  await skipLink(page).press("Enter");
  await expect(
    page.getByRole("heading", { name: /Three questions your bank transfer/ }),
  ).toBeInViewport();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("slider", { name: "You send" })).toBeFocused();
});

test.describe("on a phone", () => {
  test.use({ viewport: { width: 390, height: 664 }, hasTouch: true, isMobile: true });

  test("swiping moves the payment while pinned", async ({ page }) => {
    await page.goto("/en");
    await reachStory(page);
    const client = await page.context().newCDPSession(page);
    /** Drags one finger from the middle of the screen. Up is negative, as on a real phone. */
    async function swipe(distance: number) {
      const start = 330 - distance / 2;
      const touch = (type: "touchStart" | "touchMove" | "touchEnd", y?: number) =>
        client.send("Input.dispatchTouchEvent", {
          type,
          touchPoints: y === undefined ? [] : [{ x: 195, y }],
        });
      await touch("touchStart", start);
      for (let step = 1; step <= 20; step++) {
        await touch("touchMove", start + (distance * step) / 20);
        await page.waitForTimeout(16);
      }
      await touch("touchEnd");
    }

    await swipe(-400);
    await expect(current(page)).toHaveText("Rate held");
    expect(await pinnedTop(page)).toBe(0);
    await swipe(-400);
    await expect(current(page)).toHaveText("Checked");
    await swipe(400);
    await expect(current(page)).toHaveText("Rate held");
  });
});

test("screen readers get all four chapters in order", async ({ page }) => {
  await page.goto("/en");
  await reachStory(page);
  await expect(story(page).getByRole("heading", { level: 2 })).toHaveText(
    chapters.map(({ heading }) => heading),
  );
});

test("nothing shifts while the story loads and plays", async ({ page }) => {
  await page.addInitScript(() => {
    const store = window as unknown as { shift: number };
    store.shift = 0;
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        store.shift += (entry as PerformanceEntry & { value: number }).value;
      }
    }).observe({ type: "layout-shift", buffered: true });
  });
  await page.goto("/en");
  await page.mouse.move(640, 400);
  for (let turn = 0; turn < 40; turn++) {
    await page.mouse.wheel(0, 120);
    await page.waitForTimeout(30);
  }
  const shift = await page.evaluate(() => (window as unknown as { shift: number }).shift);
  expect(shift).toBeLessThan(0.01);
});

test("the scroll code loads only near the story", async ({ page }) => {
  const scripts: string[] = [];
  page.on("request", (request) => {
    if (request.resourceType() === "script") scripts.push(request.url());
  });
  await page.setViewportSize({ width: 1440, height: 400 });
  await page.goto("/en", { waitUntil: "networkidle" });
  const before = scripts.length;

  // The story only pins on taller windows, so this also covers resizing.
  await page.setViewportSize({ width: 1440, height: 700 });
  await reachStory(page);
  await expect.poll(() => scripts.length).toBeGreaterThan(before);
});

test("the story still works after leaving the page and coming back", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/en");
  await reachStory(page);
  await controls(page).getByRole("button", { name: "Checked" }).click();
  await expect(current(page)).toHaveText("Checked");

  await page.evaluate(() => window.scrollTo(0, 0));
  await page.getByRole("navigation").getByRole("link", { name: "Pricing" }).click();
  await expect(page).toHaveURL("/en/pricing");
  await page.mouse.wheel(0, 600);
  await page.goBack();
  await expect(page).toHaveURL("/en");

  await reachStory(page);
  await controls(page).getByRole("button", { name: "Paid out" }).click();
  await expect(current(page)).toHaveText("Paid out");
  expect(errors).toEqual([]);
});

for (const [width, height] of [
  [320, 568],
  [360, 640],
  [390, 664],
  [768, 1024],
  [1024, 600],
  [1440, 900],
  [1920, 1080],
] as const) {
  test(`every chapter fits on a ${width} by ${height} screen`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/en");
    await reachStory(page);

    for (const { status, heading } of chapters) {
      await controls(page).getByRole("button", { name: status }).click();
      await expect(marker(page)).toHaveText(status);
      await page.waitForTimeout(800);

      const text = page.getByRole("listitem").filter({ hasText: heading });
      const label = marker(page).getByText(status);
      for (const part of [text, label, controls(page), skipLink(page)]) {
        await expect(part).toBeInViewport({ ratio: 0.999 });
      }
      const textBox = (await text.boundingBox())!;
      const labelBox = (await label.boundingBox())!;
      const controlsBox = (await controls(page).boundingBox())!;
      expect(labelBox.y).toBeGreaterThanOrEqual(textBox.y + textBox.height);
      expect(labelBox.y + labelBox.height).toBeLessThan(controlsBox.y);
    }
  });
}

test.describe("the still version", () => {
  test("shows for reduced motion, and follows a change of the setting", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/en");
    await expectStillVersion(page);

    await page.emulateMedia({ reducedMotion: "no-preference" });
    await reachStory(page);
    await controls(page).getByRole("button", { name: "Rate held" }).click();
    await expect(current(page)).toHaveText("Rate held");

    await page.emulateMedia({ reducedMotion: "reduce" });
    await expectStillVersion(page);
  });

  test("shows when the visitor saves data", async ({ page }) => {
    await page.addInitScript(() =>
      Object.defineProperty(navigator, "connection", {
        value: Object.assign(new EventTarget(), { saveData: true }),
      }),
    );
    await page.goto("/en", { waitUntil: "networkidle" });
    await expectStillVersion(page);
  });

  test("shows on very short screens", async ({ page }) => {
    await page.setViewportSize({ width: 740, height: 360 });
    await page.goto("/en");
    await expectStillVersion(page);
  });

  test("shows when the scroll code cannot load", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 400 });
    await page.goto("/en", { waitUntil: "networkidle" });
    await page.route("**/*.js", (route) => route.abort());
    await page.setViewportSize({ width: 1440, height: 700 });
    await story(page).scrollIntoViewIfNeeded();
    await expectStillVersion(page);
  });
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("shows the still version", async ({ page }) => {
    await page.goto("/en");
    await expectStillVersion(page);
  });
});
