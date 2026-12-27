import type { Metadata } from "next";
import { siteContent } from "@/content/site";
import { languages } from "@/i18n/languages";
import { readLanguage } from "@/i18n/readLanguage";
import { archivo } from "../fonts";
import "../globals.css";

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const lang = await readLanguage(params);
  return { title: "Arus", description: siteContent[lang].conceptNote };
}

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
