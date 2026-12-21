import type { Language } from "@/i18n/languages";

const en = {
  hero: {
    heading: "Create, approve and follow every payment in one place",
    intro:
      "No spreadsheets, bank portals or emailed transfer slips. Follow one payment from invoice to month-end below.",
  },
  steps: {
    create: {
      name: "Create",
      text: "Choose a supplier, attach the invoice and see the full cost before you go on.",
    },
    approve: {
      name: "Approve",
      text: "Payments above your limit wait for a second person. Both names stay on the record.",
    },
    follow: {
      name: "Follow",
      text: "Watch each stage as it happens, from the locked rate to the money landing.",
    },
    close: {
      name: "Close the month",
      text: "Export every payment with its invoice and receipt, ready for your accountant.",
    },
  },
  createPanel: {
    heading: "New payment",
    rows: [
      { label: "Supplier", value: "Parts supplier, Shenzhen" },
      { label: "Invoice", value: "INV-2026-118.pdf" },
      { label: "You send", value: "IDR 412,500,000" },
      { label: "Arus fee", value: "IDR 2,062,500" },
    ],
    result: { label: "Supplier gets", value: "CNY 182,417" },
  },
  approvePanel: {
    heading: "Two approvals needed",
    approvals: [
      { label: "Finance staff", value: "Approved at 08:51" },
      { label: "Finance manager", value: "Approved at 09:01" },
    ],
    limit: { label: "Limit for one approver", value: "IDR 100,000,000" },
    note: "This payment is above the limit, so it waited for a second person.",
  },
  followPanel: { heading: "Payment to Shenzhen" },
  closePanel: {
    heading: "December payments",
    tableCaption: "Sample payments sent in December",
    columns: { invoice: "Invoice", date: "Date", sent: "Sent, IDR" },
    payments: [
      ["INV-118", "3 Dec", "412,500,000"],
      ["INV-121", "9 Dec", "86,200,000"],
      ["INV-124", "16 Dec", "158,750,000"],
    ],
    total: { label: "Total", value: "657,450,000" },
    note: "Each row keeps its invoice, approvals and receipt.",
  },
  supplier: {
    heading: "Your supplier can follow it too",
    text: "Send one link. Your supplier sees the amount, the invoice number and the current status, with no account to create.",
    privacy: "They never see your bank details, your other payments or who approved it.",
    received: "You received",
    amount: "CNY 182,417",
    status: { label: "Status", value: "Paid out at 14:10" },
    invoice: { label: "Invoice", value: "INV-2026-118" },
  },
  coverage: {
    heading: "Where you can pay",
    text: "Arrival times apply to payments approved before 14:00 Jakarta time on a working day.",
    note: "Sample coverage for a concept site.",
    tableCaption: "Countries you can pay, with currency and usual arrival time",
    columns: { country: "Country", currency: "Currency", arrives: "Usually arrives" },
    countries: [
      ["China", "CNY", "Same day"],
      ["Singapore", "SGD", "Same day"],
      ["Malaysia", "MYR", "Same day"],
      ["Thailand", "THB", "Next working day"],
      ["Vietnam", "VND", "Next working day"],
      ["Japan", "JPY", "Next working day"],
      ["South Korea", "KRW", "Next working day"],
    ],
  },
};

export type ProductContent = typeof en;

export const productContent: Record<Language, ProductContent> = { en };
