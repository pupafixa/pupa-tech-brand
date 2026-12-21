import type { Metadata } from "next";
import { ContentCard } from "@/components/content-card";
import { PageShell } from "@/components/page-shell";

export const metadata: Metadata = {
  title: "AI and Automation | Pupafixa Technologies",
  description: "A practical, problem-first approach to AI and automation.",
};

export default function AiAutomationPage() {
  return (
    <PageShell eyebrow="AI and automation" title="Let the problem lead the technology." description="AI and automation are options to explore when they can support a real workflow and create a useful, explainable outcome.">
      <div className="page-wrap content-grid">
        <ContentCard eyebrow="Start with the work" title="Find the right opportunity.">
          <p>Understand the existing process, the people who rely on it and where time or attention is being lost.</p>
        </ContentCard>
        <ContentCard eyebrow="Use technology with care" title="Keep people in the picture.">
          <p>Consider data sensitivity, accuracy, human review and the consequences of an automated decision before implementation.</p>
        </ContentCard>
      </div>
      <p className="page-note page-wrap">No AI service or automated product capability is being represented as live on this site.</p>
    </PageShell>
  );
}
