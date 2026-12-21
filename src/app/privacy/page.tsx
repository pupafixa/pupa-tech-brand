import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";

export const metadata: Metadata = {
  title: "Privacy | Pupafixa Technologies",
  description: "Draft privacy information for the Pupafixa Technologies corporate website.",
  robots: { index: false, follow: true },
};

export default function PrivacyPage() {
  return (
    <PageShell eyebrow="Privacy" title="Privacy information — draft." description="This draft describes the current static site only. It is not approved for publication as a final privacy notice.">
      <article className="page-wrap legal-copy">
        <p className="draft-banner" role="status">DRAFT — requires company owner and jurisdiction review before publication.</p>
        <h2>What this site does</h2>
        <p>The current corporate site does not provide accounts, a contact submission form, analytics or an application API. It does not intentionally collect or store information you enter.</p>
        <h2>Hosting and technical logs</h2>
        <p>The hosting provider has not been selected. The provider may process request and security logs; the applicable provider, data categories, location and retention period must be confirmed before this notice is approved.</p>
        <h2>Cookies and similar storage</h2>
        <p>No analytics or advertising cookies are configured by this site. Hosting and deployment behavior still needs review in the selected environment.</p>
        <h2>Contact and rights</h2>
        <p>A verified privacy contact, applicable legal entity, jurisdiction, rights process and effective date have not yet been provided. Those details must be added before this page is treated as a final notice.</p>
      </article>
    </PageShell>
  );
}
