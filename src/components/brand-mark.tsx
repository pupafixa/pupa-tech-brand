import { site } from "@/lib/site";

/** Central replacement point for the temporary wordmark and official logo. */
export function BrandMark() {
  return (
    <a aria-label={`${site.name}, temporary brand placeholder, home`} className="brand-mark" href="#top">
      <span aria-hidden="true" className="brand-mark__symbol">
        <span />
        <span />
        <span />
      </span>
      <span className="brand-mark__lockup">
        <span className="brand-mark__name">{site.name}</span>
        <span className="brand-mark__label">Temporary brand mark</span>
      </span>
    </a>
  );
}
