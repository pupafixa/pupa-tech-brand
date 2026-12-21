import { BrandMark } from "@/components/brand-mark";
import Link from "next/link";

const primaryLinks = [
  ["About", "/about"],
  ["Services", "/services"],
  ["Products", "/products"],
  ["Portfolio", "/portfolio"],
] as const;

const otherLinks = [
  ["Engineering", "/engineering"],
  ["AI and Automation", "/ai-automation"],
  ["Security and Reliability", "/security"],
  ["Insights", "/insights"],
] as const;

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <BrandMark />
        <nav aria-label="Main navigation" className="desktop-nav">
          {primaryLinks.map(([label, href]) => <Link href={href} key={href}>{label}</Link>)}
          <details className="nav-more">
            <summary>More</summary>
            <div>{otherLinks.map(([label, href]) => <Link href={href} key={href}>{label}</Link>)}</div>
          </details>
          <Link className="nav-cta" href="/contact">Let’s talk <span aria-hidden="true">↗</span></Link>
        </nav>
        <details className="mobile-nav">
          <summary aria-label="Toggle navigation"><span aria-hidden="true" /></summary>
          <nav aria-label="Mobile navigation">
            {[...primaryLinks, ...otherLinks].map(([label, href]) => <Link href={href} key={href}>{label}</Link>)}
            <Link href="/contact">Let’s talk <span aria-hidden="true">↗</span></Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
