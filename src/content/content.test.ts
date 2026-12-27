import { describe, expect, it } from "vitest";
import { customerStoryContent } from "@/content/customerStory";
import { demoContent } from "@/content/demo";
import { homeContent } from "@/content/home";
import { metadataContent } from "@/content/metadata";
import { pricingContent } from "@/content/pricing";
import { productContent } from "@/content/product";
import { siteContent } from "@/content/site";

/** Lists every text with its place, for example ["faq.items.0.question", "..."]. */
function listTexts(value: unknown, place: string[] = []): [string, string][] {
  if (typeof value === "string") return [[place.join("."), value]];
  return Object.entries(value as object).flatMap(([key, child]) =>
    listTexts(child, [...place, key]),
  );
}

/** The numbers in a text without separators, so "09:02" and "09.02" are the same. */
function numbersIn(text: string): string[] {
  const numbers = text.match(/\d+(?:[.,:]\d+)*/g) ?? [];
  return numbers.map((number) => number.replace(/\D/g, "")).sort();
}

describe.each([
  ["site", siteContent],
  ["home", homeContent],
  ["product", productContent],
  ["pricing", pricingContent],
  ["customer story", customerStoryContent],
  ["demo", demoContent],
  ["metadata", metadataContent],
])("the Indonesian %s text", (_name, content) => {
  const english = listTexts(content.en);
  const indonesian = listTexts(content.id);

  it("has the same parts as the English text", () => {
    expect(indonesian.map(([place]) => place)).toEqual(english.map(([place]) => place));
    expect(indonesian.filter(([, text]) => !text.trim())).toEqual([]);
  });

  it("shows the same figures", () => {
    const figures = (texts: [string, string][]) =>
      texts.map(([place, text]) => [place, numbersIn(text)]);
    expect(figures(indonesian)).toEqual(figures(english));
  });
});
