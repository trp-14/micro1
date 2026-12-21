import { expect, test, type Page } from "@playwright/test";

type Store = { transitions: number; durations: number[] };

/** Counts view transitions and notes how long their animations last. */
async function watchTransitions(page: Page) {
  await page.addInitScript(() => {
    const store = window as unknown as Store;
    store.transitions = 0;
    store.durations = [];
    const start = document.startViewTransition?.bind(document);
    if (!start) return;
    document.startViewTransition = (...values: Parameters<typeof start>) => {
      store.transitions++;
      const transition = start(...values);
      void transition.ready.then(() => {
        for (const animation of document.getAnimations()) {
          const { effect } = animation;
          if (!(effect instanceof KeyframeEffect)) continue;
          if (!effect.pseudoElement?.startsWith("::view-transition")) continue;
          store.durations.push(Number(effect.getComputedTiming().endTime));
        }
      });
      return transition;
    };
  });
  return () =>
    page.evaluate(() => {
      const { transitions, durations } = window as unknown as Store;
      return { transitions, durations };
    });
}

const menuLink = (page: Page, name: string) =>
  page.getByRole("navigation", { name: "Main" }).getByRole("link", { name });
const scrollTop = (page: Page) => page.evaluate(() => Math.round(window.scrollY));

/** Navigation, focus, scroll position and the back button. The same with or without the fade. */
async function expectNormalNavigation(page: Page) {
  await page.goto("/en");
  await page.evaluate(() => window.scrollTo(0, 500));
  await expect.poll(() => scrollTop(page)).toBe(500);

  // A new page starts at its top, with the keyboard at the start of the page.
  await menuLink(page, "Pricing").evaluate((link) => (link as HTMLElement).click());
  await expect(page).toHaveURL("/en/pricing");
  await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
  await expect.poll(() => scrollTop(page)).toBe(0);
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();

  await page.goBack();
  await expect(page).toHaveURL("/en");
  await expect.poll(() => scrollTop(page)).toBe(500);
  await page.goForward();
  await expect(page).toHaveURL("/en/pricing");
  await expect.poll(() => scrollTop(page)).toBe(0);
}

test("pages cross-fade within 250ms, and navigation works as usual", async ({ page }) => {
  const result = await watchTransitions(page);
  await expectNormalNavigation(page);
  const { transitions, durations } = await result();
  expect(transitions).toBeGreaterThan(0);
  expect(durations.length).toBeGreaterThan(0);
  expect(Math.max(...durations)).toBeLessThanOrEqual(250);
});

test("the header stays in place during the fade", async ({ page }) => {
  await page.goto("/en/product");
  const logo = page.getByRole("link", { name: "Arus home" });
  const before = await logo.boundingBox();
  await menuLink(page, "Pricing").click();
  for (let look = 0; look < 6; look++) {
    expect(await logo.boundingBox()).toEqual(before);
    await page.waitForTimeout(40);
  }
});

test("a second link works while the first page is still fading in", async ({ page }) => {
  await page.goto("/en");
  await menuLink(page, "Product").click();
  await menuLink(page, "Pricing").click();
  await expect(page).toHaveURL("/en/pricing");
  await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
});

test("with reduced motion, nothing fades", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const result = await watchTransitions(page);
  await expectNormalNavigation(page);
  expect((await result()).durations).toEqual([]);
});

test("a browser without view transitions navigates as usual", async ({ page }) => {
  await page.addInitScript(() => {
    Reflect.deleteProperty(Document.prototype, "startViewTransition");
  });
  await expectNormalNavigation(page);
});
