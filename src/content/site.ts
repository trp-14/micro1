import type { Language } from "@/i18n/languages";

/** Pages in the main menu. Each name is also its address after the language. */
export type MenuPage = "product" | "pricing" | "customer-story";

type SiteContent = {
  skipToContent: string;
  homeLabel: string;
  backToHome: string;
  menuLabel: string;
  openMenu: string;
  closeMenu: string;
  menu: { page: MenuPage; label: string }[];
  bookDemo: string;
  closingHeading: string;
  conceptNote: string;
  credit: string;
};

/** Text shared by every page: the header, menu and footer. */
export const siteContent: Record<Language, SiteContent> = {
  en: {
    skipToContent: "Skip to content",
    homeLabel: "Arus home",
    backToHome: "Back to home",
    menuLabel: "Main",
    openMenu: "Menu",
    closeMenu: "Close",
    menu: [
      { page: "product", label: "Product" },
      { page: "pricing", label: "Pricing" },
      { page: "customer-story", label: "Customer story" },
    ],
    bookDemo: "Book a demo",
    closingHeading: "Bring one real invoice. See its full cost in 20 minutes.",
    conceptNote: "Arus is a concept project, not a real payment service.",
    credit: "Designed by Teuku Ryan Pahlevi",
  },
  id: {
    skipToContent: "Lewati ke konten",
    homeLabel: "Beranda Arus",
    backToHome: "Kembali ke beranda",
    menuLabel: "Utama",
    openMenu: "Menu",
    closeMenu: "Tutup",
    menu: [
      { page: "product", label: "Produk" },
      { page: "pricing", label: "Harga" },
      { page: "customer-story", label: "Kisah pelanggan" },
    ],
    bookDemo: "Jadwalkan demo",
    closingHeading: "Bawa satu invoice asli. Lihat total biayanya dalam 20 menit.",
    conceptNote: "Arus adalah proyek konsep, bukan layanan pembayaran sungguhan.",
    credit: "Dirancang oleh Teuku Ryan Pahlevi",
  },
};
