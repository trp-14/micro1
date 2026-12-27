import { expect, test, type Page } from "@playwright/test";

const pages = ["", "/product", "/pricing", "/customer-story", "/demo"];
const languages = ["en", "id"];
const addresses = languages.flatMap((lang) => pages.map((page) => `/${lang}${page}`));

/** Only the path, because the site address differs between computers. */
const pathOf = (address: string | null) => new URL(address!).pathname;
const linkPath = async (page: Page, selector: string) =>
  pathOf(await page.locator(`head link${selector}`).getAttribute("href"));
const tag = (page: Page, name: string) =>
  page
    .locator(`head meta[property="${name}"], head meta[name="${name}"]`)
    .getAttribute("content");

test("every page has its own title and description, and names its translations", async ({
  page,
}) => {
  const titles = new Set<string>();
  const descriptions = new Set<string | null>();

  for (const lang of languages) {
    for (const path of pages) {
      await page.goto(`/${lang}${path}`);
      const title = await page.title();
      expect(title).toMatch(/ \| Arus$/);
      titles.add(title);
      const description = await tag(page, "description");
      expect(description).toMatch(/concept project|proyek konsep/);
      descriptions.add(description);

      expect(await linkPath(page, "[rel=canonical]")).toBe(`/${lang}${path}`);
      for (const other of languages) {
        expect(await linkPath(page, `[hreflang=${other}]`)).toBe(`/${other}${path}`);
      }
      expect(await linkPath(page, "[hreflang=x-default]")).toBe(`/en${path}`);
      expect(await tag(page, "og:title")).toBe(title);
      expect(pathOf(await tag(page, "og:url"))).toBe(`/${lang}${path}`);
      expect(pathOf(await tag(page, "og:image"))).toBe(`/${lang}/share-image.png`);
    }
  }

  expect(titles.size).toBe(addresses.length);
  expect(descriptions.size).toBe(addresses.length);
});

test("every page has a tab icon and an icon for phones", async ({ page, request }) => {
  for (const address of addresses) {
    await page.goto(address);
    for (const [selector, type] of [
      ["[rel=icon]", "image/svg+xml"],
      ["[rel=apple-touch-icon]", "image/png"],
    ] as const) {
      const href = await page.locator(`head link${selector}`).getAttribute("href");
      const response = await request.get(href!);
      expect(response.status()).toBe(200);
      expect(response.headers()["content-type"]).toBe(type);
    }
  }
});

test("each language has a share image", async ({ request }) => {
  for (const lang of languages) {
    const response = await request.get(`/${lang}/share-image.png`);
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toBe("image/png");
    const image = await response.body();
    // A PNG file keeps its width and height at these places.
    expect([image.readUInt32BE(16), image.readUInt32BE(20)]).toEqual([1200, 630]);
  }
});

test("the sitemap lists every page, and robots.txt points to it", async ({ request }) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  const listed = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) =>
    pathOf(match[1]!),
  );
  expect(listed.toSorted()).toEqual(addresses.toSorted());
  for (const address of listed) {
    expect((await request.get(address)).status()).toBe(200);
  }

  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toMatch(/^Sitemap: https?:\/\/.+\/sitemap\.xml$/m);
  expect(robots).not.toContain("Disallow");
});
