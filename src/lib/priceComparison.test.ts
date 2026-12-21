import { describe, expect, it } from "vitest";
import { amountRange, comparePrices } from "@/lib/priceComparison";

describe("comparePrices", () => {
  it("matches the sample payment in the design", () => {
    expect(comparePrices(412_500_000)).toEqual({
      arusFee: 2_062_500,
      arusReceives: 182_417,
      bankReceives: 179_586,
      difference: 2_831,
    });
  });

  it("is correct at both ends of the slider", () => {
    expect(comparePrices(amountRange.min)).toEqual({
      arusFee: 250_000,
      arusReceives: 22_111,
      bankReceives: 21_634,
      difference: 477,
    });
    expect(comparePrices(amountRange.max)).toEqual({
      arusFee: 10_000_000,
      arusReceives: 884_444,
      bankReceives: 871_307,
      difference: 13_137,
    });
  });

  it("can reach the default amount from the minimum in whole steps", () => {
    expect((amountRange.initial - amountRange.min) % amountRange.step).toBe(0);
    expect((amountRange.max - amountRange.min) % amountRange.step).toBe(0);
  });

  it("never shows the supplier receiving less with Arus", () => {
    for (
      let amount = amountRange.min;
      amount <= amountRange.max;
      amount += amountRange.step
    ) {
      expect(comparePrices(amount).difference).toBeGreaterThan(0);
    }
  });
});
