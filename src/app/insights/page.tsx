import type { Metadata } from "next";
import { ContentCard } from "@/components/content-card";
import { PageShell } from "@/components/page-shell";

export const metadata: Metadata = {
  title: "Insights | Pupafixa Technologies",
  description: "Notes and perspectives from Pupafixa Technologies will appear here when ready.",
};

export default function InsightsPage() {
  return (
    <PageShell eyebrow="Insights" title="Ideas should be useful." description="A place for practical notes on product engineering, digital work, AI and automation.">
      <div className="page-wrap content-grid content-grid--single">
        <ContentCard eyebrow="Coming later" title="No articles published yet.">
          <p>We will publish an insight when there is a clear idea to share and an approved author and review process.</p>
        </ContentCard>
      </div>
    </PageShell>
  );
}
