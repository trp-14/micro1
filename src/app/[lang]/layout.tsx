import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLanguage, languages } from "@/i18n/languages";
import { archivo } from "../fonts";
import "../globals.css";

export const metadata: Metadata = {
  title: "Arus",
  description: "Arus is a concept project, not a real payment service.",
};

// Only the published languages exist, so every page can be built ahead of time.
export const dynamicParams = false;

export function generateStaticParams() {
  return languages.map((lang) => ({ lang }));
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLanguage(lang)) notFound();

  return (
    <html lang={lang} className={archivo.variable}>
      <body>{children}</body>
    </html>
  );
}
