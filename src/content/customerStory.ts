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

const id: CustomerStoryContent = {
  hero: {
    heading: "Jumat sore bukan lagi waktu untuk mencocokkan bukti transfer",
    intro:
      "Bagaimana importir peralatan kopi di Jakarta dengan 40 karyawan mengubah cara membayar pemasok. Perusahaan dan angkanya fiktif.",
  },
  week: {
    totalAfter: "seminggu untuk pembayaran pemasok",
    switchLabel: "Bandingkan minggunya",
    before: "Sebelumnya",
    withArus: "Dengan Arus",
    halfHour: "30 menit",
    oneHour: "1 jam",
    hours: "jam",
    days: {
      monday: {
        name: "Senin",
        before: "Mengumpulkan invoice dari email",
        withArus: "Membuat pembayaran untuk seminggu",
      },
      tuesday: {
        name: "Selasa",
        before: "Membandingkan kurs bank",
        withArus: "Tidak ada tugas",
      },
      wednesday: {
        name: "Rabu",
        before: "Memasukkan transfer di dua portal",
        withArus: "Menyetujui pembayaran",
      },
      thursday: {
        name: "Kamis",
        before: "Menjawab pertanyaan pemasok",
        withArus: "Tidak ada tugas",
      },
      friday: {
        name: "Jumat",
        before: "Mencocokkan bukti transfer dengan invoice",
        withArus: "Meninjau dan mengekspor",
      },
    },
  },
  sections: [
    {
      heading: "Setiap pembayaran berujung pada pencarian kecil",
      paragraphs: [
        "Perusahaan ini membeli mesin giling, boiler, dan suku cadang dari 12 pemasok di empat negara. Setiap bulan ada sekitar 25 pembayaran ke luar negeri lewat dua portal bank.",
        "Pemasok bertanya di mana uang mereka. Jawabannya ada di bukti transfer PDF di kotak masuk seseorang, jadi dua orang menghabiskan sebagian besar hari Jumat untuk mencarinya.",
      ],
    },
    {
      heading: "Mereka mulai dari satu pemasok",
      paragraphs: [
        "Manajer keuangan memilih pemasok yang paling sering bertanya. Selama dua minggu, pemasok itu mendapat tautan status, sedangkan yang lain tetap memakai transfer bank.",
        "Pertanyaan dari pemasok itu berhenti. Sebanyak 11 pemasok lainnya menyusul dalam sebulan berikutnya.",
      ],
    },
    {
      heading: "Yang tidak diselesaikan Arus",
      paragraphs: [
        "Invoice dengan nomor rekening yang salah tetap berdatangan, dan tetap harus ada yang memeriksanya. Arus menandai ketidakcocokan lebih awal, tetapi tidak bisa memperbaiki invoice-nya.",
        "Minggu pertama juga lebih lambat, karena data setiap pemasok harus dimasukkan dan disetujui satu kali.",
      ],
    },
  ],
  productLink: "Lihat cara kerja pembayaran di Arus",
};

export const customerStoryContent: Record<Language, CustomerStoryContent> = { en, id };
