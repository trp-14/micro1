import type { Language } from "@/i18n/languages";

const numberLocales: Record<Language, string> = { en: "en-US" };

/** Formats a whole amount with its currency code, for example "IDR 412,500,000". */
export function formatMoney(
  currency: "IDR" | "CNY",
  amount: number,
  lang: Language,
): string {
  return `${currency} ${Math.round(amount).toLocaleString(numberLocales[lang])}`;
}
