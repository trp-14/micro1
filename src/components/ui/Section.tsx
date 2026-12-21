import type { ReactNode } from "react";

const tones = {
  white: "bg-white text-ink on-light",
  water: "bg-water text-ink on-light",
  sand: "bg-sand text-ink on-light",
  ink: "bg-ink text-white on-dark",
  route: "bg-route text-white on-dark",
};

const spacings = {
  default: "py-18 desktop:py-30",
  article: "py-18 desktop:py-26",
  closing: "py-22",
  hero: "pt-10 pb-14 desktop:pt-16 desktop:pb-24",
  heroShort: "pt-10 pb-14 desktop:pt-16 desktop:pb-22",
  none: "",
};

/** A full-width band of color. Put a Container inside it. */
export function Section({
  children,
  tone = "white",
  spacing = "default",
  id,
  label,
}: {
  children: ReactNode;
  tone?: keyof typeof tones;
  spacing?: keyof typeof spacings;
  id?: string;
  /** Names the section for screen readers. Only needed when it has no heading. */
  label?: string;
}) {
  return (
    <section id={id} aria-label={label} className={`${tones[tone]} ${spacings[spacing]}`}>
      {children}
    </section>
  );
}
