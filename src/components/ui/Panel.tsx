import type { ReactNode } from "react";

const paddings = {
  none: "",
  small: "p-7",
  table: "p-[clamp(12px,2.4vw,32px)]",
  default: "px-5 py-6 desktop:p-9",
  form: "px-5 py-6 desktop:p-10",
  large: "px-5 py-7 desktop:p-12",
  wide: "px-5 py-7 desktop:px-12 desktop:py-10",
};

/** A white surface that sits on a colored section. */
export function Panel({
  children,
  padding = "default",
  className = "",
}: {
  children: ReactNode;
  padding?: keyof typeof paddings;
  className?: string;
}) {
  return (
    <div
      className={`rounded-panel bg-white text-ink on-light ${paddings[padding]} ${className}`}
    >
      {children}
    </div>
  );
}
