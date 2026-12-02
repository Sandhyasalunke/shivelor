import type { ReactNode } from "react";

type Props = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  as?: "h1" | "h2";
  children?: ReactNode;
};

/* Centered "— EYEBROW —  Big Title  italic subtitle" heading used across the site. */
export function SectionHeading({ eyebrow, title, subtitle, as: Tag = "h2", children }: Props) {
  return (
    <header className="section-head">
      {eyebrow && <p className="eyebrow eyebrow--center">{eyebrow}</p>}
      <Tag>{title}</Tag>
      {subtitle && <p className="section-sub">{subtitle}</p>}
      {children}
    </header>
  );
}
