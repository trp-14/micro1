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

const id: HomeContent = {
  hero: {
    heading: "Ketahui biaya dan waktu tiba sebelum membayar pemasok",
    intro:
      "Arus mengirim pembayaran pemasok dari Indonesia ke seluruh Asia. Anda menyetujui satu harga, lalu memantau pembayaran sampai dananya masuk.",
    bookDemo: "Jadwalkan demo",
    seePricing: "Lihat harga",
  },
  payment: {
    mapLabel: "Peta rute pembayaran dari Jakarta ke Shenzhen",
    from: "Jakarta",
    to: "Shenzhen",
    sampleLabel: "Contoh pembayaran:",
    sampleAmount: "IDR 412.500.000",
    sampleRest: "ke pemasok suku cadang.",
    sampleHint: "Pilih satu tahap untuk memindahkannya.",
    replay: "Putar ulang pembayaran",
    stages: [
      { name: "Dikirim", time: "09.02", note: "Dua orang sudah menyetujui" },
      { name: "Kurs dikunci", time: "09.03", note: "CNY 182.417 dipastikan" },
      { name: "Lolos pemeriksaan", time: "09.20", note: "Data pemasok cocok" },
      { name: "Diterima", time: "14.10", note: "Dana sudah masuk ke rekening pemasok" },
    ],
  },
  scrollStory: {
    label: "Ikuti satu pembayaran",
    chaptersLabel: "Bab",
    skip: "Lewati cerita ini",
    chapters: [
      {
        status: "Disetujui",
        heading: "Dua orang menyetujuinya",
        text: "Pembayaran ini melebihi batas, jadi harus menunggu persetujuan orang kedua.",
      },
      {
        status: "Kurs dikunci",
        heading: "Kursnya dikunci",
        text: "CNY 182.417 dipastikan sebelum dana keluar dari rekening.",
      },
      {
        status: "Diperiksa",
        heading: "Datanya diperiksa",
        text: "Nama dan nomor rekening pemasok dicocokkan.",
      },
      {
        status: "Diterima",
        heading: "Pemasok menerima dananya",
        text: "Dana tiba pukul 14.10, dengan tanda terima untuk kedua pihak.",
      },
    ],
  },
  questions: {
    heading: "Tiga pertanyaan yang tidak dijawab transfer bank",
    items: [
      {
        question: "Di mana dananya sekarang?",
        answer:
          "Setiap pembayaran punya halaman status langsung. Bagikan tautannya dan pemasok melihat status yang sama dengan Anda, jadi tidak perlu lagi mengirim bukti transfer lewat email.",
      },
      {
        question: "Berapa total biayanya?",
        answer:
          "Biaya dan kurs ditampilkan sebelum Anda menyetujui. Jumlah yang diterima pemasok dikunci pada saat yang sama.",
      },
      {
        question: "Ini untuk invoice yang mana?",
        answer:
          "Lampirkan invoice saat membuat pembayaran. Berkas, persetujuan, dan tanda terima tersimpan bersama untuk tutup buku.",
      },
    ],
  },
  price: {
    heading: "Satu biaya, terlihat sebelum Anda menyetujui",
    intro:
      "Arus mengenakan 0,5% dari jumlah yang Anda kirim. Tidak ada biaya bulanan dan pemasok Anda tidak dikenai biaya.",
    amountLabel: "Anda kirim",
    minLabel: "IDR 50 juta",
    maxLabel: "IDR 2 miliar",
    tableCaption: "Jumlah yang diterima pemasok lewat Arus dan lewat contoh bank",
    destination: "Ke Shenzhen",
    arus: "Arus",
    bank: "Contoh bank",
    fee: "Biaya",
    rate: "Per CNY 1",
    arrives: "Tiba",
    arusArrives: "Hari yang sama",
    bankArrives: "2 sampai 4 hari",
    supplierGets: "Pemasok terima",
    differenceBefore: "Pemasok Anda menerima",
    differenceAfter: "lebih banyak.",
    note: "Angka contoh untuk situs konsep. Kolom bank memakai asumsi biaya tetap dan margin kurs 2%.",
  },
  controls: {
    heading: "Tidak ada yang bisa memindahkan dana sendirian",
    intro:
      "Anda menentukan siapa yang boleh membuat, menyetujui, dan melihat pembayaran. Pembayaran di atas batas menunggu persetujuan kedua.",
    points: [
      "Atur batas persetujuan per orang atau per tim",
      "Dapatkan peringatan saat data bank pemasok berubah",
      "Ekspor setiap tindakan untuk auditor Anda",
    ],
    panel: {
      title: "Pembayaran ke pemasok suku cadang",
      amount: "IDR 412.500.000",
      staff: "Staf keuangan",
      manager: "Manajer keuangan",
      approved: "Disetujui",
      waiting: "Menunggu Anda",
      approve: "Setujui pembayaran",
      undo: "Batalkan persetujuan",
    },
  },
  story: {
    heading:
      "Importir peralatan kopi dengan 40 karyawan berhenti mengejar bukti transfer",
    text: "Dulu, dua orang menghabiskan Jumat sore untuk mencocokkan bukti transfer dengan invoice. Sekarang setiap pembayaran membawa invoice-nya sendiri, dan pemasok mengecek statusnya sendiri.",
    note: "Kisah ini fiktif, ditulis untuk menunjukkan cara kerja halaman ini.",
    link: "Baca kisahnya",
  },
  faq: {
    heading: "Yang pertama ditanyakan tim keuangan",
    items: [
      {
        question: "Apakah pemasok saya perlu akun Arus?",
        answer:
          "Tidak. Mereka menerima dana di rekening bank yang biasa dipakai, ditambah tautan untuk memantau pembayaran.",
      },
      {
        question: "Berapa lama kurs dikunci?",
        answer:
          "Kurs dikunci selama 30 menit setelah Anda membuat pembayaran. Jika persetujuan lebih lama dari itu, Anda melihat kurs baru sebelum dana dikirim.",
      },
      {
        question: "Bagaimana jika pembayaran ditolak?",
        answer:
          "Anda melihat alasannya dan apa yang perlu diperbaiki, biasanya nomor rekening yang salah ketik. Perbaiki lalu kirim lagi tanpa membayar biaya kedua kali.",
      },
      {
        question: "Bisakah saya membayar banyak pemasok sekaligus?",
        answer:
          "Bisa. Unggah spreadsheet, periksa total biayanya, lalu setujui semuanya sekaligus atau keluarkan pembayaran tertentu.",
      },
    ],
  },
};

export const homeContent: Record<Language, HomeContent> = { en, id };
