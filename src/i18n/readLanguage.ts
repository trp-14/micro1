import { notFound } from "next/navigation";
import { isLanguage, type Language } from "@/i18n/languages";

/** Reads the language from the address, or shows the 404 page if it is not published. */
export async function readLanguage(params: Promise<{ lang: string }>): Promise<Language> {
  const { lang } = await params;
  if (!isLanguage(lang)) notFound();
  return lang;
}
