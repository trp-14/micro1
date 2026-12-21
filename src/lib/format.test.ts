import { describe, expect, it } from "vitest";
import { formatMoney } from "@/lib/format";

describe("formatMoney", () => {
  it("groups thousands and rounds to a whole amount", () => {
    expect(formatMoney("IDR", 412_500_000, "en")).toBe("IDR 412,500,000");
    expect(formatMoney("CNY", 182_416.67, "en")).toBe("CNY 182,417");
  });
});
