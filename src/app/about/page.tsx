import type { Metadata } from "next";
import { ContentCard } from "@/components/content-card";
import { PageShell } from "@/components/page-shell";
import { site, values } from "@/lib/site";

export const metadata: Metadata = {
  title: "About | Pupafixa Technologies",
  description: "Discover the purpose, principles and values behind Pupafixa Technologies.",
};

export default function AboutPage() {
  return (
    <PageShell
      eyebrow="About Pupafixa"
      title="Building technology people can trust."
      description={site.philosophy}
    >
      <div className="page-wrap content-grid">
        <ContentCard eyebrow="Our purpose" title="Start with what matters.">
          <p>We bring software engineering and practical product thinking to real problems faced by people and businesses.</p>
          <p>Technology should do more than look impressive. It should make work clearer, services more useful and important processes more dependable.</p>
        </ContentCard>
        <ContentCard eyebrow="Our approach" title="Build outcomes, not just tools.">
          <p>We define the problem and the intended outcome before choosing the technology. We value careful engineering, responsible automation and honest communication.</p>
          <p>We will describe our work, product readiness and results accurately. We will not present planned work as a released product or unverified results as proven outcomes.</p>
        </ContentCard>
      </div>

      <section aria-labelledby="values-title" className="page-wrap values-section">
        <div className="section-heading">
          <p className="eyebrow"><span aria-hidden="true" />What we stand for</p>
          <h2 id="values-title">Four principles. One standard of trust.</h2>
          <p className="section-heading__description">These values guide how we make decisions, build products and work with people.</p>
        </div>
        <div className="content-grid values-grid">
          {values.map((value, index) => (
            <ContentCard
              className="numbered-card"
              eyebrow={`0${index + 1} / VALUE`}
              key={value.title}
              title={value.title}
            >
              <p>{value.description}</p>
            </ContentCard>
          ))}
        </div>
      </section>

      <section className="page-callout page-wrap">
        <p className="eyebrow"><span aria-hidden="true" />Our point of view</p>
        <h2>Solve real problems.<br />Protect people.<br />Deliver measurable outcomes.</h2>
      </section>
      <p className="page-note page-wrap">{site.registrationNotice}</p>
    </PageShell>
  );
}
