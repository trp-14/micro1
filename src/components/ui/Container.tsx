import type { ReactNode } from "react";

/** Centers content at 1240px, with 40px at the sides on desktop and 20px on phones. */
export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto max-w-content px-5 desktop:px-10 ${className}`}>
      {children}
    </div>
  );
}
