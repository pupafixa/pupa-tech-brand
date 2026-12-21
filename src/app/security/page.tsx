import type { Metadata } from "next";
import { ContentCard } from "@/components/content-card";
import { PageShell } from "@/components/page-shell";

export const metadata: Metadata = {
  title: "Security and Reliability | Pupafixa Technologies",
  description: "Current security boundaries and pending operational controls for Pupafixa Technologies.",
};

export default function SecurityPage() {
  return (
    <PageShell eyebrow="Security and reliability" title="Clear boundaries. Honest status." description="Security depends on the actual product and deployment. Here is what is in place for this corporate site and what remains to be configured.">
      <div className="page-wrap content-grid">
        <ContentCard eyebrow="Current website" title="A static corporate site.">
          <ul className="check-list">
            <li>No accounts, authentication, database or product data access.</li>
            <li>No site form submission, analytics or customer data collection.</li>
            <li>Product applications retain independent identity, data and deployment boundaries.</li>
            <li>Environment files are excluded from Git; `.env.example` is a placeholder only.</li>
          </ul>
        </ContentCard>
        <ContentCard eyebrow="Before deployment" title="Operational controls need an owner.">
          <p>Hosting, monitoring, response procedures, backup arrangements and deployment controls have not been established in this repository.</p>
          <p>Headers and hosting controls should be reviewed against the chosen deployment environment before launch.</p>
        </ContentCard>
      </div>
      <p className="page-note page-wrap">This page describes the current repository foundation; it is not a certification or security audit of independent products.</p>
    </PageShell>
  );
}
