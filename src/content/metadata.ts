import type { Language } from "@/i18n/languages";

/** Every page, by its address after the language. Home has none. */
export const sitePages = ["", "product", "pricing", "customer-story", "demo"] as const;

export type SitePage = (typeof sitePages)[number];

type PageText = { title: string; description: string };

/** What search results, browser tabs and shared links say about each page. */
export const metadataContent: Record<Language, Record<SitePage, PageText>> = {
  en: {
    "": {
      title: "Supplier payments from Indonesia to Asia",
      description:
        "Know the cost and arrival time before you pay an overseas supplier, then watch the payment until it lands.",
    },
    product: {
      title: "How it works",
      description:
        "Create, approve and follow every supplier payment in one place, from invoice to month-end.",
    },
    pricing: {
      title: "Pricing",
      description:
        "Pay 0.5% per payment, with no monthly plan, setup fee or minimum. Work out your monthly cost.",
    },
    "customer-story": {
      title: "Customer story",
      description:
        "How a fictional coffee equipment importer in Jakarta stopped matching bank slips on Friday afternoons.",
    },
    demo: {
      title: "Book a demo",
      description:
        "See what your next supplier payment would cost in a 20-minute video call.",
    },
  },
  id: {
    "": {
      title: "Pembayaran pemasok dari Indonesia ke Asia",
      description:
        "Ketahui biaya dan waktu tiba sebelum membayar pemasok di luar negeri, lalu pantau pembayaran sampai dananya masuk.",
    },
    product: {
      title: "Cara kerja",
      description:
        "Buat, setujui, dan pantau setiap pembayaran pemasok di satu tempat, dari invoice sampai tutup buku.",
    },
    pricing: {
      title: "Harga",
      description:
        "Bayar 0,5% per pembayaran, tanpa biaya bulanan, biaya awal, atau jumlah minimum. Hitung biaya bulanan Anda.",
    },
    "customer-story": {
      title: "Kisah pelanggan",
      description:
        "Bagaimana importir peralatan kopi fiktif di Jakarta berhenti mencocokkan bukti transfer setiap Jumat sore.",
    },
    demo: {
      title: "Jadwalkan demo",
      description:
        "Lihat biaya pembayaran pemasok Anda berikutnya dalam panggilan video 20 menit.",
    },
  },
};
