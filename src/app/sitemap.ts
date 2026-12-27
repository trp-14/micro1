import type { MetadataRoute } from "next";
import { sitePages } from "@/content/metadata";
import { languages } from "@/i18n/languages";
import { languagePaths, pagePath } from "@/lib/pageMetadata";
import { siteUrl } from "@/lib/siteUrl";

const fullAddress = (path: string) => new URL(path, siteUrl).href;

export default function sitemap(): MetadataRoute.Sitemap {
  return sitePages.flatMap((page) => {
    const alternates = Object.fromEntries(
      Object.entries(languagePaths(page)).map(([lang, path]) => [
        lang,
        fullAddress(path),
      ]),
    );
    return languages.map((lang) => ({
      url: fullAddress(pagePath(lang, page)),
      alternates: { languages: alternates },
    }));
  });
}
