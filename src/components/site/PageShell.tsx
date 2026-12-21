import type { ReactNode } from "react";
import type { MenuPage } from "@/content/site";
import type { Language } from "@/i18n/languages";
import { Footer } from "./Footer";
import { Header, type HeaderTone } from "./Header";
import { PageContent } from "./PageContent";
import { SkipLink } from "./SkipLink";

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
      <SkipLink lang={lang} />
      <Header lang={lang} current={current} tone={tone} />
      <PageContent>{children}</PageContent>
      <Footer lang={lang} />
    </>
  );
}
