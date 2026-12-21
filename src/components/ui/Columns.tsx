import type { ReactNode } from "react";

const ratios = {
  equal: "desktop:grid-cols-2",
  narrowWide: "desktop:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]",
  wideNarrow: "desktop:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]",
};

const gaps = {
  default: "gap-8 desktop:gap-18",
  close: "gap-8 desktop:gap-12",
  wide: "gap-10 desktop:gap-22",
};

const alignments = {
  start: "items-start",
  center: "items-center",
  end: "items-end",
  stretch: "",
};

/** Two columns on desktop that become one on phones. Give it exactly two children. */
export function Columns({
  children,
  ratio = "equal",
  gap = "default",
  align = "start",
  className = "",
}: {
  children: ReactNode;
  ratio?: keyof typeof ratios;
  gap?: keyof typeof gaps;
  align?: keyof typeof alignments;
  className?: string;
}) {
  return (
    <div
      className={`grid grid-cols-1 ${ratios[ratio]} ${gaps[gap]} ${alignments[align]} ${className}`}
    >
      {children}
    </div>
  );
}
