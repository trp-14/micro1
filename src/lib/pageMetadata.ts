import type { Metadata } from "next";
import { homeContent } from "@/content/home";
import { metadataContent, type SitePage } from "@/content/metadata";
import { siteContent } from "@/content/site";
import { defaultLanguage, languages, type Language } from "@/i18n/languages";

export const shareImageSize = { width: 1200, height: 630 };

const openGraphLocales: Record<Language, string> = { en: "en_US", id: "id_ID" };

export function pagePath(lang: Language, page: SitePage): string {
  return page ? `/${lang}/${page}` : `/${lang}`;
}

/** The same page in every language. "x-default" is for visitors who read none of them. */
export function languagePaths(page: SitePage): Record<string, string> {
  return {
    ...Object.fromEntries(languages.map((lang) => [lang, pagePath(lang, page)])),
    "x-default": pagePath(defaultLanguage, page),
  };
}

/** The title, description and links in a page's head. The layout adds the site address to each path. */
export function pageMetadata(lang: Language, page: SitePage): Metadata {
  const text = metadataContent[lang][page];
  const title = `${text.title} | Arus`;
  // Search results and shared links should say that this is not a real service.
  const description = `${text.description} ${siteContent[lang].conceptNote}`;

  return {
    title,
    description,
    alternates: { canonical: pagePath(lang, page), languages: languagePaths(page) },
    openGraph: {
      type: "website",
      siteName: "Arus",
      title,
      description,
      url: pagePath(lang, page),
      locale: openGraphLocales[lang],
      alternateLocale: languages
        .filter((language) => language !== lang)
        .map((language) => openGraphLocales[language]),
      images: [
        {
          url: `/${lang}/share-image.png`,
          ...shareImageSize,
          type: "image/png",
          alt: `Arus. ${homeContent[lang].hero.heading}`,
        },
      ],
    },
    twitter: { card: "summary_large_image" },
  };
}
