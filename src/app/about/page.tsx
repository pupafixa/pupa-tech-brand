import type { Metadata } from "next";
import { ContentCard } from "@/components/content-card";
import { PageShell } from "@/components/page-shell";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About | Pupafixa Technologies",
  description: "Learn about Pupafixa Technologies and its focus on useful digital products and software solutions.",
};

export default function AboutPage() {
  return (
    <PageShell eyebrow="About Pupafixa" title="Technology with a practical purpose." description={`${site.name} is focused on digital products and software solutions for practical business problems.`}>
      <div className="page-wrap content-grid">
        <ContentCard eyebrow="What guides us" title="Start with the problem.">
          <p>Useful technology starts with a clear view of the work, the people involved and the outcome that matters.</p>
          <p>Our public company story and verified history are still being prepared. We will add those details when they are approved.</p>
        </ContentCard>
        <ContentCard eyebrow="How we work" title="Make progress useful.">
          <p>We bring product thinking and software engineering together, choosing tools in service of the goal.</p>
          <p>We value clear decisions, independent product boundaries and honest communication about what is ready.</p>
        </ContentCard>
      </div>
      <section className="page-callout page-wrap">
        <p className="eyebrow"><span aria-hidden="true" />Our point of view</p>
        <h2>Build outcomes,<br />not just tools.</h2>
      </section>
      <p className="page-note page-wrap">{site.registrationNotice}</p>
    </PageShell>
  );
}
