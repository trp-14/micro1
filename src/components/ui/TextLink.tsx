import Link from "next/link";
import type { ReactNode } from "react";

const spacings = { default: "py-2.5", roomy: "py-3" };

/** A standalone link, with enough padding to be an easy touch target. */
export function TextLink({
  href,
  children,
  spacing = "default",
}: {
  href: string;
  children: ReactNode;
  /** Use "roomy" beside a button or at the end of a page. */
  spacing?: keyof typeof spacings;
}) {
  return (
    <Link
      href={href}
      className={`inline-block font-semibold underline underline-offset-[5px] hover:text-route-dark ${spacings[spacing]}`}
    >
      {children}
    </Link>
  );
}
