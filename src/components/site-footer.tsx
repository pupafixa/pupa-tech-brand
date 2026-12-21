import { BrandMark } from "@/components/brand-mark";
import { site } from "@/lib/site";
import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__main">
        <BrandMark />
        <p>{site.positioning}</p>
        <Link href="/">Home <span aria-hidden="true">↑</span></Link>
      </div>
      <div className="site-footer__bottom">
        <span>© {new Date().getFullYear()} {site.name}</span>
        <nav aria-label="Legal information" className="site-footer__legal">
          <Link href="/privacy">Privacy (draft)</Link>
          <Link href="/terms">Terms (draft)</Link>
        </nav>
      </div>
    </footer>
  );
}
