/** Languages the site is published in. */
export const languages = ["en", "id"] as const;

export type Language = (typeof languages)[number];

/** Each language in its own words, for the link that switches to it. */
export const languageNames: Record<Language, string> = {
  en: "English",
  id: "Indonesia",
};

export const defaultLanguage: Language = "en";

export function isLanguage(value: string): value is Language {
  return (languages as readonly string[]).includes(value);
}
