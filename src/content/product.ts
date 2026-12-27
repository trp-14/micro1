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

const id: ProductContent = {
  hero: {
    heading: "Buat, setujui, dan pantau setiap pembayaran di satu tempat",
    intro:
      "Tanpa spreadsheet, portal bank, atau bukti transfer lewat email. Ikuti satu pembayaran dari invoice sampai tutup buku di bawah ini.",
  },
  steps: {
    create: {
      name: "Buat",
      text: "Pilih pemasok, lampirkan invoice, dan lihat total biayanya sebelum melanjutkan.",
    },
    approve: {
      name: "Setujui",
      text: "Pembayaran di atas batas menunggu orang kedua. Kedua nama tetap tercatat.",
    },
    follow: {
      name: "Pantau",
      text: "Lihat setiap tahap saat terjadi, dari kurs yang dikunci sampai dana masuk.",
    },
    close: {
      name: "Tutup buku",
      text: "Ekspor setiap pembayaran beserta invoice dan tanda terimanya, siap untuk akuntan Anda.",
    },
  },
  createPanel: {
    heading: "Pembayaran baru",
    rows: [
      { label: "Pemasok", value: "Pemasok suku cadang, Shenzhen" },
      { label: "Invoice", value: "INV-2026-118.pdf" },
      { label: "Anda kirim", value: "IDR 412.500.000" },
      { label: "Biaya Arus", value: "IDR 2.062.500" },
    ],
    result: { label: "Pemasok terima", value: "CNY 182.417" },
  },
  approvePanel: {
    heading: "Perlu dua persetujuan",
    approvals: [
      { label: "Staf keuangan", value: "Disetujui pukul 08.51" },
      { label: "Manajer keuangan", value: "Disetujui pukul 09.01" },
    ],
    limit: { label: "Batas untuk satu penyetuju", value: "IDR 100.000.000" },
    note: "Pembayaran ini melebihi batas, jadi menunggu persetujuan orang kedua.",
  },
  followPanel: { heading: "Pembayaran ke Shenzhen" },
  closePanel: {
    heading: "Pembayaran Desember",
    tableCaption: "Contoh pembayaran yang dikirim pada bulan Desember",
    columns: { invoice: "Invoice", date: "Tanggal", sent: "Dikirim, IDR" },
    payments: [
      ["INV-118", "3 Des", "412.500.000"],
      ["INV-121", "9 Des", "86.200.000"],
      ["INV-124", "16 Des", "158.750.000"],
    ],
    total: { label: "Total", value: "657.450.000" },
    note: "Setiap baris menyimpan invoice, persetujuan, dan tanda terimanya.",
  },
  supplier: {
    heading: "Pemasok Anda juga bisa memantaunya",
    text: "Kirim satu tautan. Pemasok melihat jumlah, nomor invoice, dan status terkini tanpa perlu membuat akun.",
    privacy:
      "Mereka tidak pernah melihat data bank Anda, pembayaran lain, atau siapa yang menyetujuinya.",
    received: "Anda menerima",
    amount: "CNY 182.417",
    status: { label: "Status", value: "Diterima pukul 14.10" },
    invoice: { label: "Invoice", value: "INV-2026-118" },
  },
  coverage: {
    heading: "Negara tujuan pembayaran",
    text: "Waktu tiba berlaku untuk pembayaran yang disetujui sebelum pukul 14.00 WIB pada hari kerja.",
    note: "Contoh cakupan untuk situs konsep.",
    tableCaption: "Negara tujuan pembayaran, dengan mata uang dan perkiraan waktu tiba",
    columns: { country: "Negara", currency: "Mata uang", arrives: "Biasanya tiba" },
    countries: [
      ["Tiongkok", "CNY", "Hari yang sama"],
      ["Singapura", "SGD", "Hari yang sama"],
      ["Malaysia", "MYR", "Hari yang sama"],
      ["Thailand", "THB", "Hari kerja berikutnya"],
      ["Vietnam", "VND", "Hari kerja berikutnya"],
      ["Jepang", "JPY", "Hari kerja berikutnya"],
      ["Korea Selatan", "KRW", "Hari kerja berikutnya"],
    ],
  },
};

export const productContent: Record<Language, ProductContent> = { en, id };
