import { BrandMark } from "@/components/brand-mark";

const links = [
  ["About", "#about"],
  ["Services", "#services"],
  ["Products", "#products"],
  ["Portfolio", "#portfolio"],
  ["Engineering", "#engineering"],
] as const;

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <BrandMark />
        <nav aria-label="Main navigation" className="desktop-nav">
          {links.map(([label, href]) => <a href={href} key={href}>{label}</a>)}
          <a className="nav-cta" href="#contact">Let’s talk <span aria-hidden="true">↗</span></a>
        </nav>
        <details className="mobile-nav">
          <summary aria-label="Toggle navigation"><span aria-hidden="true" /></summary>
          <nav aria-label="Mobile navigation">
            {links.map(([label, href]) => <a href={href} key={href}>{label}</a>)}
            <a href="#contact">Let’s talk <span aria-hidden="true">↗</span></a>
          </nav>
        </details>
      </div>
    </header>
  );
}
