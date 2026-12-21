import type { ReactNode } from "react";
import { siteContent, type MenuPage } from "@/content/site";
import type { Language } from "@/i18n/languages";
import { Footer } from "./Footer";
import { Header, type HeaderTone } from "./Header";

/** The frame around every standard page: skip link, header, main content and footer. */
export function PageShell({
  lang,
  current,
  tone = "water",
  children,
}: {
  lang: Language;
  current?: MenuPage;
  tone?: HeaderTone;
  children: ReactNode;
}) {
  return (
    <>
      <a
        href="#content"
        className="sr-only rounded-control bg-ink px-5 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-10 focus:px-5 focus:py-3"
      >
        {siteContent[lang].skipToContent}
      </a>
      <Header lang={lang} current={current} tone={tone} />
      <main id="content" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <Footer lang={lang} />
    </>
  );
}
