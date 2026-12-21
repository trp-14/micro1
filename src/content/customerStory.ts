import type { Language } from "@/i18n/languages";

const en = {
  hero: {
    heading: "Friday afternoons are no longer for matching bank slips",
    intro:
      "How a 40-person coffee equipment importer in Jakarta changed the way it pays suppliers. The company and its numbers are fictional.",
  },
  week: {
    totalAfter: "a week on supplier payments",
    switchLabel: "Compare the week",
    before: "Before",
    withArus: "With Arus",
    halfHour: "30 minutes",
    oneHour: "1 hour",
    hours: "hours",
    days: {
      monday: {
        name: "Monday",
        before: "Collect invoices from email",
        withArus: "Create payments for the week",
      },
      tuesday: {
        name: "Tuesday",
        before: "Compare bank rates",
        withArus: "Nothing to do",
      },
      wednesday: {
        name: "Wednesday",
        before: "Enter transfers in two portals",
        withArus: "Approve payments",
      },
      thursday: {
        name: "Thursday",
        before: "Answer supplier questions",
        withArus: "Nothing to do",
      },
      friday: {
        name: "Friday",
        before: "Match bank slips to invoices",
        withArus: "Review and export",
      },
    },
  },
  sections: [
    {
      heading: "Every payment started a small search",
      paragraphs: [
        "The company buys grinders, boilers and spare parts from 12 suppliers in four countries. Each month it made about 25 overseas payments through two bank portals.",
        "Suppliers asked where their money was. The answer sat in a PDF slip in somebody's inbox, so two people spent most of Friday looking.",
      ],
    },
    {
      heading: "They moved one supplier first",
      paragraphs: [
        "The finance manager chose the supplier who asked the most questions. For two weeks, that supplier got a status link and everyone else stayed on bank transfer.",
        "The questions from that supplier stopped. The other 11 moved over the next month.",
      ],
    },
    {
      heading: "What Arus didn't fix",
      paragraphs: [
        "Invoices with the wrong account number still came in, and someone still had to check them. Arus flagged the mismatch earlier, but it couldn't correct the invoice.",
        "The first week was also slower, because each supplier's details had to be entered and approved once.",
      ],
    },
  ],
  productLink: "See how a payment works in Arus",
};

export type CustomerStoryContent = typeof en;

export const customerStoryContent: Record<Language, CustomerStoryContent> = { en };
