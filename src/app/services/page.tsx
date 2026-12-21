import type { Metadata } from "next";
import { ContentCard } from "@/components/content-card";
import { PageShell } from "@/components/page-shell";
import { services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services | Pupafixa Technologies",
  description: "Product engineering, software solutions, and practical AI and automation exploration.",
};

export default function ServicesPage() {
  return (
    <PageShell eyebrow="Services" title="Move important work forward." description="Start from the business need and define a useful technology outcome before choosing how to build it.">
      <div className="page-wrap content-grid">
        {services.map((service, index) => (
          <ContentCard className="numbered-card" eyebrow={`0${index + 1} / SERVICE`} key={service.title} title={service.title}>
            <p>{service.description}</p>
            <p><strong>Outcome to aim for:</strong> {service.outcome}</p>
          </ContentCard>
        ))}
      </div>
      <p className="page-note page-wrap">Specific scope, deliverables and availability are confirmed for each engagement.</p>
    </PageShell>
  );
}
