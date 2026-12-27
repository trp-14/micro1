import { describe, expect, it } from "vitest";
import { formatMoney, formatNumber } from "@/lib/format";

describe("formatMoney", () => {
  it("groups thousands and rounds to a whole amount", () => {
    expect(formatMoney("IDR", 412_500_000, "en")).toBe("IDR 412,500,000");
    expect(formatMoney("CNY", 182_416.67, "en")).toBe("CNY 182,417");
  });

  it("uses Indonesian separators", () => {
    expect(formatMoney("IDR", 412_500_000, "id")).toBe("IDR 412.500.000");
  });
});

describe("formatNumber", () => {
  it("uses the decimal mark of the language", () => {
    expect(formatNumber(9.5, "en")).toBe("9.5");
    expect(formatNumber(9.5, "id")).toBe("9,5");
  });
});
