import Link from "next/link";

/** The Arus name and wave, linked to Home. */
export function Logo({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      aria-label={label}
      className="inline-flex min-h-11 items-center gap-2.5 text-[1.625rem] font-bold tracking-[-0.03em] no-underline font-stretch-[120%] hover:text-route-dark"
    >
      <svg width="34" height="22" viewBox="0 0 34 22" fill="none" aria-hidden="true">
        <path
          d="M2 17C9 17 10 5 17 5S25 13 32 5"
          strokeWidth="4"
          strokeLinecap="round"
          className="stroke-route"
        />
      </svg>
      <span>Arus</span>
    </Link>
  );
}
