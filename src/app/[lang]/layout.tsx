import type { Metadata } from "next";
import { languages } from "@/i18n/languages";
import { readLanguage } from "@/i18n/readLanguage";
import { siteUrl } from "@/lib/siteUrl";
import { archivo } from "../fonts";
import "../globals.css";

// Each page adds its own title and links with pageMetadata.
export const metadata: Metadata = { metadataBase: siteUrl };

// Only the published languages exist, so every page can be built ahead of time.
export const dynamicParams = false;

export function generateStaticParams() {
  return languages.map((lang) => ({ lang }));
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const lang = await readLanguage(params);

  return (
    <html lang={lang} className={archivo.variable}>
      <body>{children}</body>
    </html>
  );
}
