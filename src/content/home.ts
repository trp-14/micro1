import type { Language } from "@/i18n/languages";

const en = {
  hero: {
    heading: "Know the cost and arrival time before you pay a supplier",
    intro:
      "Arus sends supplier payments from Indonesia to the rest of Asia. You approve one price, then watch the payment until it lands.",
    bookDemo: "Book a demo",
    seePricing: "See pricing",
  },
  payment: {
    mapLabel: "Map of a payment route from Jakarta to Shenzhen",
    from: "Jakarta",
    to: "Shenzhen",
    sampleLabel: "Sample payment:",
    sampleAmount: "IDR 412,500,000",
    sampleRest: "to a parts supplier.",
    sampleHint: "Pick a step to move it.",
    replay: "Replay the payment",
    stages: [
      { name: "Sent", time: "09:02", note: "Two people approved it" },
      { name: "Rate locked", time: "09:03", note: "CNY 182,417 confirmed" },
      { name: "Checks passed", time: "09:20", note: "Supplier details match" },
      { name: "Paid out", time: "14:10", note: "Money is in their account" },
    ],
  },
  scrollStory: {
    label: "Follow one payment",
    chaptersLabel: "Chapters",
    skip: "Skip this story",
    chapters: [
      {
        status: "Approved",
        heading: "Two people approve it",
        text: "The payment is above the limit, so it waits for a second person.",
      },
      {
        status: "Rate held",
        heading: "The rate is held",
        text: "CNY 182,417 is confirmed before anything leaves the account.",
      },
      {
        status: "Checked",
        heading: "The details are checked",
        text: "The supplier's name and account number are compared.",
      },
      {
        status: "Paid out",
        heading: "The supplier is paid",
        text: "The money arrives at 14:10, with a receipt for both sides.",
      },
    ],
  },
  questions: {
    heading: "Three questions your bank transfer leaves open",
    items: [
      {
        question: "Where is the money now?",
        answer:
          "Every payment has a live page. Share the link and your supplier sees the same status you do, so nobody has to email a transfer slip.",
      },
      {
        question: "What will it cost in total?",
        answer:
          "The fee and exchange rate are shown before you approve. The amount your supplier receives is locked at the same moment.",
      },
      {
        question: "Which invoice was it for?",
        answer:
          "Attach the invoice when you create the payment. The file, approvals and receipt stay together for month-end.",
      },
    ],
  },
  price: {
    heading: "One fee, shown before you approve",
    intro:
      "Arus charges 0.5% of the amount you send. There is no monthly plan and no charge to your supplier.",
    amountLabel: "You send",
    minLabel: "IDR 50 million",
    maxLabel: "IDR 2 billion",
    tableCaption: "What your supplier receives with Arus and with a sample bank",
    destination: "To Shenzhen",
    arus: "Arus",
    bank: "Sample bank",
    fee: "Fee",
    rate: "Per CNY 1",
    arrives: "Arrives",
    arusArrives: "Same day",
    bankArrives: "2 to 4 days",
    supplierGets: "Supplier gets",
    differenceBefore: "Your supplier receives",
    differenceAfter: "more.",
    note: "Sample figures for a concept site. The bank column assumes a flat fee and a 2% margin on the rate.",
  },
  controls: {
    heading: "No single person can move the money",
    intro:
      "You decide who can create, approve and view payments. Anything above your limit waits for a second approval.",
    points: [
      "Set approval limits by person or team",
      "Get alerted when a supplier's bank details change",
      "Export every action for your auditor",
    ],
    panel: {
      title: "Payment to parts supplier",
      amount: "IDR 412,500,000",
      staff: "Finance staff",
      manager: "Finance manager",
      approved: "Approved",
      waiting: "Waiting for you",
      approve: "Approve payment",
      undo: "Undo approval",
    },
  },
  story: {
    heading: "A 40-person coffee equipment importer stops chasing transfer slips",
    text: "Before, two people spent Friday afternoons matching bank slips to invoices. Now each payment carries its own invoice, and suppliers check the status themselves.",
    note: "This story is fictional, written to show how the page works.",
    link: "Read the story",
  },
  faq: {
    heading: "Questions finance teams ask first",
    items: [
      {
        question: "Does my supplier need an Arus account?",
        answer:
          "No. They receive the money in their usual bank account, plus a link to follow the payment.",
      },
      {
        question: "How long is the exchange rate held?",
        answer:
          "The rate is held for 30 minutes after you create a payment. If approval takes longer, you see the new rate before anything is sent.",
      },
      {
        question: "What happens if a payment is rejected?",
        answer:
          "You see the reason and what to correct, usually a mistyped account number. Fix it and send again without paying a second fee.",
      },
      {
        question: "Can I pay many suppliers at once?",
        answer:
          "Yes. Upload a spreadsheet, check the total cost, then approve the whole batch or remove single payments.",
      },
    ],
  },
};

export type HomeContent = typeof en;

export const homeContent: Record<Language, HomeContent> = { en };
