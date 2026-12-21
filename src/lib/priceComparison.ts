/** Sample figures for the concept site, not real rates. */
export const arusFeeRate = 0.005;
export const arusRate = 2250;
export const bankFee = 350_000;
export const bankRate = 2295;

/** The amounts the Home page slider allows, in IDR. */
export const amountRange = {
  min: 50_000_000,
  max: 2_000_000_000,
  step: 12_500_000,
  initial: 412_500_000,
};

/** Compares what a supplier receives, in CNY, when `amount` IDR is sent each way. */
export function comparePrices(amount: number) {
  const arusFee = amount * arusFeeRate;
  const arusReceives = Math.round((amount - arusFee) / arusRate);
  const bankReceives = Math.round((amount - bankFee) / bankRate);

  return {
    arusFee,
    arusReceives,
    bankReceives,
    difference: arusReceives - bankReceives,
  };
}
