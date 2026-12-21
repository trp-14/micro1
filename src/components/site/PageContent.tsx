import { ViewTransition, type ReactNode } from "react";

/**
 * The main content of a page. Following a link cross-fades it with the next page's content.
 * Browsers without view transitions simply show the next page. The fade is in globals.css.
 */
export function PageContent({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      <main id="content" tabIndex={-1} className="outline-none">
        {children}
      </main>
    </ViewTransition>
  );
}
