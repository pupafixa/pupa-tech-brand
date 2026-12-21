import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Contact | Pupafixa Technologies",
  description: "Contact information for Pupafixa Technologies is being confirmed.",
};

export default function ContactPage() {
  return (
    <PageShell eyebrow="Contact" title="Let’s talk about meaningful work." description="We welcome thoughtful conversations about software, digital products and practical business problems.">
      <section aria-labelledby="contact-status" className="page-wrap contact-panel">
        <h2 id="contact-status">Contact details in preparation</h2>
        <p>A verified company contact address and message delivery path have not yet been confirmed. The form below can validate a message, but it cannot send or store it.</p>
        <ContactForm />
      </section>
    </PageShell>
  );
}
