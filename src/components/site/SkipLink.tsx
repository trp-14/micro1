import { siteContent } from "@/content/site";
import type { Language } from "@/i18n/languages";

/** The first stop for keyboard users. The page's main element needs `id="content"` and `tabIndex={-1}`. */
export function SkipLink({ lang }: { lang: Language }) {
  return (
    <a
      href="#content"
      className="sr-only rounded-control bg-ink px-5 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-10 focus:px-5 focus:py-3"
    >
      {siteContent[lang].skipToContent}
    </a>
  );
}
