import type { Language } from "@/i18n/languages";

const numberLocales: Record<Language, string> = { en: "en-US", id: "id-ID" };

/** Formats a whole amount with its currency code, for example "IDR 412,500,000", or "IDR 412.500.000" in Indonesian. */
export function formatMoney(
  currency: "IDR" | "CNY",
  amount: number,
  lang: Language,
): string {
  return `${currency} ${Math.round(amount).toLocaleString(numberLocales[lang])}`;
}

/** Formats a plain number, for example "9.5", or "9,5" in Indonesian. */
export function formatNumber(value: number, lang: Language): string {
  return value.toLocaleString(numberLocales[lang]);
}
