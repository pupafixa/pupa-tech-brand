import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";

export const metadata: Metadata = {
  title: "Terms | Pupafixa Technologies",
  description: "Draft website terms for the Pupafixa Technologies corporate website.",
  robots: { index: false, follow: true },
};

export default function TermsPage() {
  return (
    <PageShell eyebrow="Terms" title="Website terms — draft." description="This draft is not an offer, product contract or approved legal document.">
      <article className="page-wrap legal-copy">
        <p className="draft-banner" role="status">DRAFT — requires company owner and jurisdiction review before publication.</p>
        <h2>About this website</h2>
        <p>This website provides general information about Pupafixa Technologies and a directory of named products. It does not create an account, purchase or service relationship.</p>
        <h2>Product information</h2>
        <p>Product details and development status are shown only when confirmed. A product name on this site does not represent availability, a feature promise or a service-level commitment.</p>
        <h2>Ownership and permitted use</h2>
        <p>Ownership, permissions, liability, dispute handling and applicable-law terms need review against the company’s legal entity and the intended use of the website.</p>
        <h2>Approval details pending</h2>
        <p>The legal entity, governing jurisdiction, effective date and approved contact for these terms have not been provided. This page must remain marked as a draft until those details are reviewed and approved.</p>
      </article>
    </PageShell>
  );
}
