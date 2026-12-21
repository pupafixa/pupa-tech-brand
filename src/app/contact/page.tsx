import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";

export const metadata: Metadata = {
  title: "Contact | Pupafixa Technologies",
  description: "Contact information for Pupafixa Technologies is being confirmed.",
};

export default function ContactPage() {
  return (
    <PageShell eyebrow="Contact" title="Let’s talk about meaningful work." description="We welcome thoughtful conversations about software, digital products and practical business problems.">
      <section aria-labelledby="contact-status" className="page-wrap contact-panel">
        <h2 id="contact-status">Contact details in preparation</h2>
        <p>A verified company contact address and message delivery path have not yet been confirmed. We are not collecting or storing messages through this website.</p>
        <p className="form-note">A contact form will be enabled after its destination and secure delivery process are confirmed.</p>
      </section>
    </PageShell>
  );
}
