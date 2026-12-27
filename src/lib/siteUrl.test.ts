import { describe, expect, it } from "vitest";
import { readSiteUrl } from "@/lib/siteUrl";

describe("readSiteUrl", () => {
  it("accepts an address with or without a slash at the end", () => {
    expect(readSiteUrl("https://example.com").href).toBe("https://example.com/");
    expect(readSiteUrl("https://example.com/").href).toBe("https://example.com/");
  });

  it("uses the development address when nothing is set", () => {
    expect(readSiteUrl(undefined).href).toBe("http://localhost:3000/");
    expect(readSiteUrl("").href).toBe("http://localhost:3000/");
  });

  it("explains what is wrong with an address it cannot use", () => {
    for (const value of ["example.com", "example.com:3000", "https://example.com/en"]) {
      expect(() => readSiteUrl(value)).toThrow("must look like https://example.com");
    }
  });
});
