import { describe, expect, it } from "vitest";
import { averagePaymentRange, monthlyPrice, paymentCountRange } from "@/lib/monthlyPrice";

describe("monthlyPrice", () => {
  it("is correct at the minimum", () => {
    expect(monthlyPrice(paymentCountRange.min, averagePaymentRange.min)).toEqual({
      totalSent: 10_000_000,
      feePerPayment: 50_000,
      monthlyCost: 50_000,
    });
  });

  it("is correct at the default", () => {
    expect(monthlyPrice(paymentCountRange.initial, averagePaymentRange.initial)).toEqual({
      totalSent: 1_800_000_000,
      feePerPayment: 750_000,
      monthlyCost: 9_000_000,
    });
  });

  it("is correct at the maximum", () => {
    expect(monthlyPrice(paymentCountRange.max, averagePaymentRange.max)).toEqual({
      totalSent: 60_000_000_000,
      feePerPayment: 5_000_000,
      monthlyCost: 300_000_000,
    });
  });

  it("can reach every default from the minimum in whole steps", () => {
    for (const range of [paymentCountRange, averagePaymentRange]) {
      expect((range.initial - range.min) % range.step).toBe(0);
      expect((range.max - range.min) % range.step).toBe(0);
    }
  });
});
