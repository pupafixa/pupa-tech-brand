import { BrandMark } from "@/components/brand-mark";
import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__main">
        <BrandMark />
        <p>{site.positioning}</p>
        <a href="#top">Back to top <span aria-hidden="true">↑</span></a>
      </div>
      <div className="site-footer__bottom">
        <span>© {new Date().getFullYear()} {site.name}</span>
        <span>Independent products. Shared purpose.</span>
      </div>
    </footer>
  );
}
