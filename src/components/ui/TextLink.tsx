import Link from "next/link";
import type { ReactNode } from "react";

/** A standalone link, with enough padding to be an easy touch target. */
export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-block py-2.5 font-semibold underline underline-offset-[5px] hover:text-route-dark"
    >
      {children}
    </Link>
  );
}
