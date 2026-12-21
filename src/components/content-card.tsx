import type { ReactNode } from "react";

type ContentCardProps = {
  eyebrow?: string;
  title: string;
  children: ReactNode;
  className?: string;
};

export function ContentCard({ eyebrow, title, children, className = "" }: ContentCardProps) {
  return (
    <article className={`content-card ${className}`.trim()}>
      {eyebrow ? <p className="content-card__eyebrow">{eyebrow}</p> : null}
      <h2>{title}</h2>
      <div className="content-card__body">{children}</div>
    </article>
  );
}
