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

const id: PricingContent = {
  hero: {
    heading: "Bayar 0,5% per pembayaran, tanpa biaya lain",
    intro:
      "Tanpa biaya bulanan, biaya awal, atau jumlah minimum. Jika sebulan tidak ada pembayaran, Anda tidak membayar apa pun.",
  },
  calculator: {
    count: {
      label: "Pembayaran per bulan",
      one: "pembayaran",
      many: "pembayaran",
      minLabel: "1",
      maxLabel: "60",
    },
    average: {
      label: "Rata-rata pembayaran",
      minLabel: "IDR 10 juta",
      maxLabel: "IDR 1 miliar",
    },
    monthlyCost: "Biaya bulanan Anda",
    totalSent: "Total yang Anda kirim",
    feePerPayment: "Biaya untuk satu pembayaran rata-rata",
  },
  extras: {
    heading: "Biaya untuk hal lainnya",
    text: "Inilah biaya tambahan yang bisa muncul belakangan di rekening koran.",
    tableCaption: "Biaya Arus untuk layanan tambahan",
    columns: { situation: "Situasi", youPay: "Anda bayar" },
    situations: [
      "Menambah anggota tim",
      "Membatalkan sebelum disetujui",
      "Mengirim ulang setelah ditolak",
      "Biaya di bank pemasok Anda",
      "Mengekspor catatan untuk audit",
    ],
  },
  invoice: {
    heading: "Satu invoice, dihitung baris demi baris",
    text: "Anda melihat rincian yang sama sebelum setiap persetujuan. Jika kurs berubah sebelum itu, Anda melihat kurs barunya terlebih dahulu.",
    note: "Angka contoh untuk situs konsep.",
    youSend: "Anda kirim",
    fee: "Biaya Arus, 0,5%",
    leftToConvert: "Sisa untuk dikonversi",
    rate: "Kurs untuk CNY 1",
    supplierGets: "Pemasok terima",
  },
  faq: {
    heading: "Pertanyaan tentang harga",
    items: [
      {
        question: "Apakah ada margin tambahan pada kurs?",
        answer:
          "Tidak. Kurs yang Anda lihat adalah kurs yang kami bayar. Biaya 0,5% ditampilkan di barisnya sendiri.",
      },
      {
        question: "Apakah pembayaran besar mendapat biaya lebih rendah?",
        answer:
          "Tidak. Persentasenya sama untuk semua jumlah, jadi Anda selalu bisa menghitungnya sendiri.",
      },
      {
        question: "Kapan biayanya diambil?",
        answer:
          "Biaya dipotong dari jumlah yang Anda kirim, tepat saat pembayaran disetujui. Tidak ada tagihan terpisah.",
      },
    ],
  },
};

export const pricingContent: Record<Language, PricingContent> = { en, id };
