/** Languages the site is published in. Indonesian ("id") is added in Step 16. */
export const languages = ["en"] as const;

export type Language = (typeof languages)[number];

export const defaultLanguage: Language = "en";

export function isLanguage(value: string): value is Language {
  return (languages as readonly string[]).includes(value);
}
