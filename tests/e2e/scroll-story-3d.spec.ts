import { expect, test, type Page } from "@playwright/test";
import { needsWebGL } from "./helpers/browsers";
import {
  chapters,
  controls,
  current,
  expectStillVersion,
  marker,
  pinnedTop,
  reachStory,
  set3D,
  story,
  watchLayoutShift,
} from "./helpers/story";

// A small window, because test computers often draw 3D without a graphics card.
test.use({ viewport: { width: 800, height: 600 } });

// One after another, because drawing 3D without a graphics card keeps a computer busy.
test.describe.configure({ mode: "default" });

const canvas = (page: Page) => story(page).locator("canvas");
const sceneMarker = (page: Page) => page.getByTestId("scene-marker");

async function reachScene(page: Page) {
  await page.goto("/en");
  await reachStory(page);
  await expect(story(page)).toHaveAttribute("data-scene", "true");
}

/** The pinned story with the flat map, still working. */
async function expectFlatMap(page: Page) {
  await expect(canvas(page)).toHaveCount(0);
  await expect(marker(page)).toBeVisible();
  await controls(page).getByRole("button", { name: "Checked" }).click();
  await expect(current(page)).toHaveText("Checked");
  await expect(marker(page)).toHaveText("Checked");
  expect(await pinnedTop(page)).toBe(0);
}

test("the 3D model replaces the flat map and follows the chapters", async ({
  page,
  browserName,
}) => {
  await needsWebGL(page, browserName);
  await set3D(page, "good");
  const layoutShift = await watchLayoutShift(page);
  await reachScene(page);
  await expect(marker(page)).toBeHidden();

  // Jumps between chapters. Smooth scrolling would draw enough slow frames, on a computer
  // without a graphics card, to bring the flat map back.
  for (const [index, share] of [
    [1, 0.35],
    [3, 0.95],
    [0, 0.05],
  ] as const) {
    await story(page).evaluate((element, share) => {
      const { top, height } = element.getBoundingClientRect();
      window.scrollTo(0, top + window.scrollY + (height - window.innerHeight) * share);
    }, share);
    const { status } = chapters[index]!;
    await expect(current(page)).toHaveText(status);
    await expect(sceneMarker(page)).toHaveText(status);
    await expect(sceneMarker(page).getByText(status)).toBeInViewport({ ratio: 0.99 });
  }
  expect(await layoutShift()).toBeLessThan(0.01);
});

test("nothing is drawn while the story stands still", async ({ page, browserName }) => {
  await needsWebGL(page, browserName);
  await set3D(page, "good");
  await page.addInitScript(() => {
    const store = window as unknown as { draws: number };
    store.draws = 0;
    const draw = WebGL2RenderingContext.prototype.drawElements;
    WebGL2RenderingContext.prototype.drawElements = function (...values) {
      store.draws++;
      return draw.apply(this, values);
    };
  });
  const draws = () => page.evaluate(() => (window as unknown as { draws: number }).draws);
  await reachScene(page);
  await expect.poll(draws).toBeGreaterThan(0);

  await page.waitForTimeout(1000);
  const before = await draws();
  await page.waitForTimeout(1000);
  expect(await draws()).toBe(before);
});

test("leaving the page frees the graphics card, and coming back works", async ({
  page,
  browserName,
}) => {
  await needsWebGL(page, browserName);
  await set3D(page, "good");
  await reachScene(page);
  const context = await canvas(page).evaluateHandle((element) =>
    (element as HTMLCanvasElement).getContext("webgl2"),
  );
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.getByRole("navigation").getByRole("link", { name: "Pricing" }).click();
  await expect(page).toHaveURL("/en/pricing");
  await expect(page.locator("canvas")).toHaveCount(0);
  await expect.poll(() => context.evaluate((gl) => gl!.isContextLost())).toBe(true);

  await page.goBack();
  await reachStory(page);
  await expect(story(page)).toHaveAttribute("data-scene", "true");
});

test("without WebGL, the still version shows", async ({ page }) => {
  await set3D(page, "none");
  await page.goto("/en");
  await story(page).scrollIntoViewIfNeeded();
  await expectStillVersion(page);
});

test("without a graphics card, the flat map stays", async ({ page }) => {
  await set3D(page, "slow");
  await page.goto("/en");
  await reachStory(page);
  await expectFlatMap(page);
});

test("the flat map stays when the 3D code cannot load", async ({ page }) => {
  await set3D(page, "good");
  let blocked = 0;
  await page.route("**/*.js", async (route) => {
    const response = await route.fetch();
    if (!(await response.text()).includes("WebGLRenderer")) {
      return route.fulfill({ response });
    }
    blocked++;
    return route.abort();
  });
  await page.goto("/en");
  await reachStory(page);
  await expect.poll(() => blocked).toBeGreaterThan(0);
  await expectFlatMap(page);
  // Links load more code in the background, which may still be on its way.
  await page.unrouteAll({ behavior: "ignoreErrors" });
});

test("the flat map stays when the 3D model cannot start", async ({ page }) => {
  await set3D(page, "good");
  await page.addInitScript(() => {
    // The first check passes. Anything that draws on the page then fails.
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (
      this: HTMLCanvasElement,
      ...values: Parameters<typeof original>
    ) {
      return this.isConnected ? null : original.apply(this, values);
    } as typeof original;
  });
  await page.goto("/en");
  await reachStory(page);
  await expectFlatMap(page);
});

test("the flat map returns when the browser takes the graphics card away", async ({
  page,
  browserName,
}) => {
  await needsWebGL(page, browserName);
  await set3D(page, "good");
  await reachScene(page);
  await canvas(page).evaluate((element) =>
    (element as HTMLCanvasElement)
      .getContext("webgl2")!
      .getExtension("WEBGL_lose_context")!
      .loseContext(),
  );
  await expectFlatMap(page);
});

test("the flat map returns when the 3D model runs slowly", async ({
  page,
  browserName,
}) => {
  await needsWebGL(page, browserName);
  await set3D(page, "good");
  await reachScene(page);
  await page.evaluate(() => {
    // Scrolls back and forth while every frame takes 80ms.
    const end = performance.now() + 9000;
    let turn = 0;
    function slowFrame(now: number) {
      while (performance.now() < now + 80);
      window.scrollBy(0, turn++ % 20 < 10 ? 60 : -60);
      if (now < end) requestAnimationFrame(slowFrame);
    }
    requestAnimationFrame(slowFrame);
  });
  await expect(canvas(page)).toHaveCount(0, { timeout: 12_000 });
  await expect(marker(page)).toBeVisible();
  expect(await pinnedTop(page)).toBe(0);
});
