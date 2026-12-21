import type { ReactNode } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

type PageShellProps = {
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
};

export function PageShell({ eyebrow, title, description, children }: PageShellProps) {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader />
      <main id="main">
        <header aria-labelledby="page-title" className="page-hero page-wrap">
          <p className="eyebrow"><span aria-hidden="true" />{eyebrow}</p>
          <h1 id="page-title">{title}</h1>
          <p className="page-hero__description">{description}</p>
        </header>
        <div className="page-content">{children}</div>
      </main>
      <SiteFooter />
    </>
  );
}
