import type { Language } from "@/i18n/languages";

const en = {
  heading: "See what your next supplier payment would cost",
  intro:
    "A 20-minute video call with a payments specialist. Bring one real invoice if you have it.",
  agenda: [
    { time: "5 min", topic: "How you pay suppliers today" },
    { time: "10 min", topic: "Your invoice, priced from start to finish" },
    { time: "5 min", topic: "Your questions about approvals and setup" },
  ],
  form: {
    heading: "Book a demo",
    name: { label: "Full name", error: "Enter your name so we know who to ask for." },
    email: {
      label: "Work email",
      error: "Enter a full email address, like name@company.com.",
    },
    volume: {
      label: "Overseas payments each month",
      options: { "1-5": "1 to 5", "6-20": "6 to 20", "21+": "More than 20" },
    },
    honeypot: "Leave this field empty",
    submit: "Book a demo",
    privacy: "We use these details only to arrange the call.",
    failed:
      "The request didn't go through. Your answers are still here, so check your connection and send it again.",
  },
  sending: "Sending your request",
  success: {
    heading: "Demo requested,",
    text: "On a live site, you'd now get an email to pick a time. This is a concept project, so nothing was sent.",
    restart: "Start again",
  },
};

export type DemoContent = typeof en;

const id: DemoContent = {
  heading: "Lihat biaya pembayaran pemasok Anda berikutnya",
  intro:
    "Panggilan video 20 menit dengan spesialis pembayaran. Siapkan satu invoice asli jika ada.",
  agenda: [
    { time: "5 mnt", topic: "Cara Anda membayar pemasok saat ini" },
    { time: "10 mnt", topic: "Biaya invoice Anda, dihitung dari awal sampai akhir" },
    { time: "5 mnt", topic: "Pertanyaan Anda tentang persetujuan dan persiapan" },
  ],
  form: {
    heading: "Jadwalkan demo",
    name: {
      label: "Nama lengkap",
      error: "Isi nama Anda agar kami tahu siapa yang akan dihubungi.",
    },
    email: {
      label: "Email kantor",
      error: "Isi alamat email lengkap, seperti nama@perusahaan.com.",
    },
    volume: {
      label: "Pembayaran ke luar negeri per bulan",
      options: { "1-5": "1 sampai 5", "6-20": "6 sampai 20", "21+": "Lebih dari 20" },
    },
    honeypot: "Biarkan kolom ini kosong",
    submit: "Jadwalkan demo",
    privacy: "Data ini hanya kami gunakan untuk mengatur panggilan.",
    failed:
      "Permintaan tidak terkirim. Jawaban Anda masih ada di sini, jadi periksa koneksi Anda lalu kirim lagi.",
  },
  sending: "Mengirim permintaan Anda",
  success: {
    heading: "Demo sudah diminta,",
    text: "Di situs sungguhan, Anda akan menerima email untuk memilih waktu. Ini proyek konsep, jadi tidak ada yang dikirim.",
    restart: "Mulai lagi",
  },
};

export const demoContent: Record<Language, DemoContent> = { en, id };
