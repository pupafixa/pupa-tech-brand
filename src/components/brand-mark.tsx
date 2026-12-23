import { site } from "@/lib/site";
import Link from "next/link";

/** Shared Pupafixa wordmark. Replace the CSS emblem with the supplied official logo asset when available. */
export function BrandMark() {
  return (
    <Link aria-label={`${site.name}, home`} className="brand-mark" href="/">
      <span aria-hidden="true" className="brand-mark__symbol">
        <span />
        <span />
        <span />
      </span>
      <span className="brand-mark__lockup">
        <span className="brand-mark__name">PUPAFIXA</span>
        <span className="brand-mark__label">{site.descriptor}</span>
      </span>
    </Link>
  );
}
