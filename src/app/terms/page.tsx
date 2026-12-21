import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";

export const metadata: Metadata = {
  title: "Terms | Pupafixa Technologies",
  description: "Draft website terms for the Pupafixa Technologies corporate website.",
  robots: { index: false, follow: true },
};

export default function TermsPage() {
  return (
    <PageShell eyebrow="Terms" title="Terms of service — draft." description="Nigeria-oriented working draft for this informational website. It is not a product contract or approved legal document.">
      <article className="page-wrap legal-copy">
        <p className="draft-banner" role="status">DRAFT — confirm the contracting person, legal identity, liability language, governing law, courts, notices and effective date with the business owner and Nigerian legal counsel.</p>
        <h2>Website and status of the brand</h2>
        <p>This website presents general information about the Pupafixa Technologies brand and its products. The brand is not currently registered with Nigeria’s Corporate Affairs Commission (CAC). No CAC registration number, registered office or registered-company status is claimed.</p>
        <p>The identity and legal capacity of the person who may enter into any future agreement under this brand must be confirmed. This website alone does not identify that contracting party.</p>
        <h2>Product information</h2>
        <p>Pupafixa Invoice Studio and ChopFlow are in development. PupafixaCare is planned / in development. Listing a product does not mean it is available for purchase, live, or providing a particular feature. No product features, launch dates, service levels or warranties are promised by this directory.</p>
        <h2>Use of this website</h2>
        <p>Use the public information lawfully and do not attempt to disrupt the website or access systems that are not made public. The scope of permitted use and any restrictions require legal review before these terms are final.</p>
        <h2>Intellectual property</h2>
        <p>Ownership and permissions for the website’s text, design, marks and future product materials must be confirmed by the rights holder. No rights beyond those provided by applicable law are granted by this draft.</p>
        <h2>Liability and disputes</h2>
        <p>Any limitations, consumer-rights provisions, governing law, dispute process and courts must be written or approved by Nigerian counsel for the confirmed contracting party. No limitation of liability or jurisdiction is asserted in this draft.</p>
        <h2>Notices and changes</h2>
        <p>No verified notice address or email is currently available. Add approved notice details and an effective date before removing this draft notice or treating these terms as operative.</p>
      </article>
    </PageShell>
  );
}
