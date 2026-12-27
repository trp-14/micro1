import { describe, expect, it } from "vitest";
import { defaultLanguage, isLanguage, languages } from "@/i18n/languages";

describe("languages", () => {
  it("publishes the default language", () => {
    expect(languages).toContain(defaultLanguage);
  });

  it("accepts a published language and rejects anything else", () => {
    expect(isLanguage("en")).toBe(true);
    expect(isLanguage("id")).toBe(true);
    expect(isLanguage("fr")).toBe(false);
    expect(isLanguage("")).toBe(false);
  });
});
