import { expect, type Page } from "@playwright/test";

export const chapters = [
  { status: "Approved", heading: "Two people approve it" },
  { status: "Rate held", heading: "The rate is held" },
  { status: "Checked", heading: "The details are checked" },
  { status: "Paid out", heading: "The supplier is paid" },
];

export const story = (page: Page) =>
  page.getByRole("region", { name: "Follow one payment" });
export const controls = (page: Page) => page.getByRole("group", { name: "Chapters" });
export const current = (page: Page) => controls(page).locator("[aria-current=step]");
export const marker = (page: Page) => page.getByTestId("story-marker");
export const skipLink = (page: Page) =>
  page.getByRole("link", { name: "Skip this story" });

/** Scrolls until the story has just pinned. */
export async function reachStory(page: Page) {
  await story(page).evaluate((element) =>
    window.scrollTo(0, element.getBoundingClientRect().top + window.scrollY + 2),
  );
  await expect(current(page)).toHaveText("Approved");
}

/** How far the top of the pinned screen is from the top of the window. */
export const pinnedTop = (page: Page) =>
  story(page).evaluate((element) =>
    Math.round(element.firstElementChild!.firstElementChild!.getBoundingClientRect().top),
  );

export async function expectStillVersion(page: Page) {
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

/**
 * Tests decide what the browser reports about 3D, because real test computers differ:
 * "good" pretends there is a graphics card, "slow" that there is none, "none" that
 * WebGL is missing. The site first checks a canvas that is not on the page. That check
 * gets an answer even where the browser has no WebGL, such as Firefox on GitHub.
 */
export async function set3D(page: Page, quality: "good" | "slow" | "none") {
  await page.addInitScript((wanted) => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (
      this: HTMLCanvasElement,
      type: string,
      options?: WebGLContextAttributes,
    ) {
      if (type.startsWith("webgl")) {
        if (wanted === "none") return null;
        if (wanted === "slow" && options?.failIfMajorPerformanceCaveat) return null;
        options = { ...options, failIfMajorPerformanceCaveat: false };
      }
      const context = Reflect.apply(original, this, [type, options]);
      const isCheck = type.startsWith("webgl") && !this.isConnected;
      return context ?? (isCheck ? { getExtension: () => null } : null);
    } as typeof original;
  }, quality);
}

/** Adds up every layout shift from the start of the page. */
export async function watchLayoutShift(page: Page) {
  await page.addInitScript(() => {
    const store = window as unknown as { shift: number };
    store.shift = 0;
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        store.shift += (entry as PerformanceEntry & { value: number }).value;
      }
    }).observe({ type: "layout-shift", buffered: true });
  });
  return () => page.evaluate(() => (window as unknown as { shift: number }).shift);
}
