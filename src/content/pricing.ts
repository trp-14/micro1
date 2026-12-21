import type { Language } from "@/i18n/languages";

const en = {
  hero: {
    heading: "Pay 0.5% per payment, with no other fees",
    intro:
      "No monthly plan, setup fee or minimum. In a month with no payments, you pay nothing.",
  },
  calculator: {
    count: {
      label: "Payments each month",
      one: "payment",
      many: "payments",
      minLabel: "1",
      maxLabel: "60",
    },
    average: {
      label: "Average payment",
      minLabel: "IDR 10 million",
      maxLabel: "IDR 1 billion",
    },
    monthlyCost: "Your monthly cost",
    totalSent: "You send in total",
    feePerPayment: "Fee on one average payment",
  },
  extras: {
    heading: "What everything else costs",
    text: "These are the extras that can turn up later on a bank statement.",
    tableCaption: "What Arus charges for extras",
    columns: { situation: "Situation", youPay: "You pay" },
    situations: [
      "Adding people to your team",
      "Cancelling before approval",
      "Sending again after a rejection",
      "Charges at your supplier's bank",
      "Exporting records for an audit",
    ],
  },
  invoice: {
    heading: "One invoice, worked out line by line",
    text: "You see this same breakdown before every approval. If the rate changes before then, you see the new one first.",
    note: "Sample figures for a concept site.",
    youSend: "You send",
    fee: "Arus fee, 0.5%",
    leftToConvert: "Left to convert",
    rate: "Rate for CNY 1",
    supplierGets: "Supplier gets",
  },
  faq: {
    heading: "Questions about price",
    items: [
      {
        question: "Do you add a margin to the exchange rate?",
        answer:
          "No. The rate you see is the rate we pay. The 0.5% fee is shown on its own line.",
      },
      {
        question: "Do larger payments get a lower fee?",
        answer:
          "No. The fee is the same for every size, so you can always work it out yourself.",
      },
      {
        question: "When is the fee taken?",
        answer:
          "It comes out of the amount you send, at the moment the payment is approved. There is no separate invoice.",
      },
    ],
  },
};

export type PricingContent = typeof en;

export const pricingContent: Record<Language, PricingContent> = { en };
