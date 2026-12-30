import { BrandMark } from "@/components/brand-mark";
import { site } from "@/lib/site";
import Link from "next/link";

const contactLinks = {
  whatsapp: "https://wa.me/2347031685508",
  email: "mailto:stepfoxy42@gmail.com",
  facebook: "https://www.facebook.com/share/1FeTFEJ1CK/",
};

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__main">
        <BrandMark />
        <p>{site.positioning}</p>
        <Link href="/">Home <span aria-hidden="true">↑</span></Link>
      </div>
      <div className="site-footer__contact">
        <a href={contactLinks.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>
        <a href={contactLinks.email}>Email</a>
        <a href={contactLinks.facebook} target="_blank" rel="noopener noreferrer" aria-label="Pupafixa Technologies on Facebook">
          <svg aria-hidden="true" viewBox="0 0 24 24" width="17" height="17" fill="currentColor">
            <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.5 1.6-1.5h1.7V3.1c-.3 0-1.4-.1-2.6-.1-2.6 0-4.4 1.6-4.4 4.5v2.1H7v3.2h2.8V21h3.7Z" />
          </svg>
          Facebook
        </a>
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
