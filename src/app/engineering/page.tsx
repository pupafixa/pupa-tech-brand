import type { Metadata } from "next";
import { ContentCard } from "@/components/content-card";
import { PageShell } from "@/components/page-shell";

export const metadata: Metadata = {
  title: "Engineering | Pupafixa Technologies",
  description: "The engineering principles behind Pupafixa Technologies product and software work.",
};

const principles = [
  ["Understand first", "Start with the people, constraints and real work behind the problem."],
  ["Build with intent", "Choose technology to serve the outcome, with room to adapt as needs change."],
  ["Make progress visible", "Keep decisions understandable and move forward in useful, reviewable steps."],
];

export default function EngineeringPage() {
  return (
    <PageShell eyebrow="Engineering" title="Good engineering is a way of thinking." description="Clear problem definition, careful technical decisions and a focus on usefulness guide how we approach building.">
      <div className="page-wrap content-grid">
        {principles.map(([title, description], index) => (
          <ContentCard className="numbered-card" eyebrow={`PRINCIPLE 0${index + 1}`} key={title} title={title}>
            <p>{description}</p>
          </ContentCard>
        ))}
      </div>
      <div className="page-wrap capability-note"><p className="eyebrow"><span aria-hidden="true" />Areas of focus</p><p>Product engineering · Digital experiences · AI and automation</p></div>
    </PageShell>
  );
}
