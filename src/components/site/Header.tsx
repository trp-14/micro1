import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { siteContent, type MenuPage } from "@/content/site";
import type { Language } from "@/i18n/languages";
import { Logo } from "./Logo";
import { PhoneMenu } from "./PhoneMenu";

const tones = { water: "bg-water", sand: "bg-sand" };

export type HeaderTone = keyof typeof tones;

export function Header({
  lang,
  current,
  tone,
}: {
  lang: Language;
  /** The menu page being shown. Leave it out on pages that are not in the menu. */
  current?: MenuPage;
  /** Matches the first section of the page, so the two read as one surface. */
  tone: HeaderTone;
}) {
  const content = siteContent[lang];
  const demoHref = `/${lang}/demo`;
  const links = content.menu.map(({ page, label }) => ({
    href: `/${lang}/${page}`,
    label,
    isCurrent: page === current,
  }));

  return (
    <header className={`${tones[tone]} on-light`}>
      <Container className="flex flex-wrap items-center justify-between gap-x-6">
        <div className="my-[18px]">
          <Logo href={`/${lang}`} label={content.homeLabel} />
        </div>

        <nav
          aria-label={content.menuLabel}
          className="my-[18px] hidden items-center gap-8 text-small font-medium desktop:flex"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={link.isCurrent ? "page" : undefined}
              className={`py-2.5 no-underline hover:text-route-dark ${link.isCurrent ? "shadow-[inset_0_-3px_0_var(--color-route)]" : ""}`}
            >
              {link.label}
            </Link>
          ))}
          <Button href={demoHref} size="compact">
            {content.bookDemo}
          </Button>
        </nav>

        <PhoneMenu
          links={[
            ...links,
            { href: demoHref, label: content.bookDemo, isCurrent: false },
          ]}
          label={content.menuLabel}
          openText={content.openMenu}
          closeText={content.closeMenu}
        />
      </Container>
    </header>
  );
}
