import { site } from "@/lib/site";
import Link from "next/link";

/** Central replacement point for the temporary wordmark and official logo. */
export function BrandMark() {
  return (
    <Link aria-label={`${site.name}, temporary brand placeholder, home`} className="brand-mark" href="/">
      <span aria-hidden="true" className="brand-mark__symbol">
        <span />
        <span />
        <span />
      </span>
      <span className="brand-mark__lockup">
        <span className="brand-mark__name">{site.name}</span>
        <span className="brand-mark__label">Temporary brand mark</span>
      </span>
    </Link>
  );
}
