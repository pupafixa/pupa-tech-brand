import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Contact | Pupafixa Technologies",
  description: "Contact Pupafixa Technologies by WhatsApp, email or Facebook.",
};

export default function ContactPage() {
  return (
    <PageShell eyebrow="Contact" title="Let’s talk about meaningful work." description="We welcome thoughtful conversations about software, digital products and practical business problems.">
      <section aria-labelledby="contact-status" className="page-wrap contact-panel">
        <h2 id="contact-status">Reach Pupafixa Technologies</h2>
        <p>Choose a direct contact channel. For the quickest conversation, message us on WhatsApp.</p>
        <div className="contact-channels">
          <a href="https://wa.me/2347031685508" target="_blank" rel="noopener noreferrer">
            <span>WhatsApp</span><strong>0703 168 5508</strong>
          </a>
          <a href="mailto:stepfoxy42@gmail.com">
            <span>Email</span><strong>stepfoxy42@gmail.com</strong>
          </a>
          <a href="https://www.facebook.com/share/1FeTFEJ1CK/" target="_blank" rel="noopener noreferrer">
            <span>Facebook</span><strong>Pupafixa Technologies Page</strong>
          </a>
        </div>
        <p>The form below currently validates your message in the browser only; it does not send or store submissions. Please use WhatsApp or email for enquiries.</p>
        <ContactForm />
      </section>
    </PageShell>
  );
}
