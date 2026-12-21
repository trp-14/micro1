import { arusFeeRate } from "@/lib/priceComparison";

/** The number of payments a month the Pricing calculator allows. */
export const paymentCountRange = { min: 1, max: 60, step: 1, initial: 12 };

/** The average payment the Pricing calculator allows, in IDR. */
export const averagePaymentRange = {
  min: 10_000_000,
  max: 1_000_000_000,
  step: 10_000_000,
  initial: 150_000_000,
};

/** What a month of payments costs, in IDR. */
export function monthlyPrice(count: number, average: number) {
  const totalSent = count * average;

  return {
    totalSent,
    feePerPayment: average * arusFeeRate,
    monthlyCost: totalSent * arusFeeRate,
  };
}
