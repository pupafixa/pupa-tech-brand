import type { Metadata } from "next";
import { ContentCard } from "@/components/content-card";
import { PageShell } from "@/components/page-shell";

export const metadata: Metadata = {
  title: "Portfolio | Pupafixa Technologies",
  description: "Verified project examples and outcomes will be published here when approved.",
};

export default function PortfolioPage() {
  return (
    <PageShell eyebrow="Portfolio" title="Real work deserves real details." description="We are preparing verified project descriptions, responsibilities and outcomes for this page.">
      <div className="page-wrap content-grid content-grid--single">
        <ContentCard eyebrow="Case studies in preparation" title="No unverified work presented.">
          <p>There are no approved case studies ready to publish yet. We will add project material when the work, attribution and results can be confirmed.</p>
        </ContentCard>
      </div>
    </PageShell>
  );
}
