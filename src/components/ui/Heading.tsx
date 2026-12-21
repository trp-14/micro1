import type { ReactNode } from "react";

const sizes = {
  home: "type-heading text-home",
  page: "type-heading text-page",
  campaign: "type-heading text-campaign",
  demo: "type-heading text-demo",
  closing: "type-heading text-closing",
  chapter: "type-heading text-chapter",
  section: "type-heading text-section",
  teaser: "type-heading text-teaser",
  article: "type-heading text-article",
  form: "type-heading text-form",
  success: "type-heading text-success-title",
  question: "text-question font-semibold",
  panel: "text-panel font-semibold font-stretch-[110%]",
  item: "text-item font-semibold",
};

/**
 * `level` sets the document outline and `size` sets the look, so a heading never
 * has to skip a level to look right.
 */
export function Heading({
  children,
  level,
  size,
  className = "",
}: {
  children: ReactNode;
  level: 1 | 2 | 3;
  size: keyof typeof sizes;
  className?: string;
}) {
  const Tag = `h${level}` as const;
  return <Tag className={`${sizes[size]} ${className}`}>{children}</Tag>;
}
