"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import type { Language } from "@/i18n/languages";

export type MenuLink = {
  href: string;
  label: string;
  isCurrent: boolean;
  /** Set on a link to another language, so its name is pronounced correctly. */
  lang?: Language;
};

/**
 * The menu button and the links that open under the header, for phones only.
 * Without JavaScript the links are always shown and the button is hidden.
 */
export function PhoneMenu({
  links,
  label,
  openText,
  closeText,
}: {
  links: MenuLink[];
  label: string;
  openText: string;
  closeText: string;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!isOpen) return;

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setIsOpen(false);
      buttonRef.current?.focus();
    }

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls={menuId}
        onClick={() => setIsOpen(!isOpen)}
        className="my-[18px] inline-flex min-h-11 items-center rounded-control border-[1.5px] border-ink px-4 text-small font-semibold desktop:hidden noscript:hidden"
      >
        {isOpen ? closeText : openText}
      </button>

      <div
        id={menuId}
        className={`grid basis-full transition-[grid-template-rows] duration-350 ease-standard desktop:hidden noscript:grid-rows-[1fr] ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
      >
        {/* Links show at once when opening, so Tab reaches them, and hide after closing. */}
        <nav
          aria-label={label}
          className={`flex min-h-0 flex-col overflow-hidden text-[1.375rem] font-semibold noscript:visible ${isOpen ? "visible" : "invisible transition-[visibility] duration-350"}`}
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              lang={link.lang}
              hrefLang={link.lang}
              aria-current={link.isCurrent ? "page" : undefined}
              onClick={() => setIsOpen(false)}
              className="border-t border-ink/30 py-3 no-underline -outline-offset-3 hover:text-route-dark"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
}
