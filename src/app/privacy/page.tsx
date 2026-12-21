import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";

export const metadata: Metadata = {
  title: "Privacy | Pupafixa Technologies",
  description: "Draft privacy information for the Pupafixa Technologies corporate website.",
  robots: { index: false, follow: true },
};

export default function PrivacyPage() {
  return (
    <PageShell eyebrow="Privacy" title="Privacy policy — draft." description="Nigeria-oriented working draft for the current site. It requires confirmation and professional legal review before publication.">
      <article className="page-wrap legal-copy">
        <p className="draft-banner" role="status">DRAFT — this page is not a final privacy notice. Confirm the controller, lawful basis, hosting/log handling, contact route and effective date with the business owner and Nigerian privacy counsel.</p>
        <p>This draft is prepared with reference to the <a href="https://ndpc.gov.ng/wp-content/uploads/2024/03/Nigeria_Data_Protection_Act_2023.pdf" rel="noreferrer" target="_blank">Nigeria Data Protection Act, 2023</a>. It is not a legal opinion or a claim of compliance.</p>
        <h2>Who is responsible</h2>
        <p>“Pupafixa Technologies” is currently a brand and is not registered with Nigeria’s Corporate Affairs Commission (CAC). The legal person responsible for any processing, its address, and an appropriate privacy contact have not been confirmed. These details must be provided before publication as a final notice.</p>
        <h2>Information handled by the contact form</h2>
        <p>If you submit the contact form, the name, email address, subject and message are sent to this site’s contact endpoint for validation and basic automated-spam checks. The endpoint does not deliver, save or intentionally log the message body. It returns a clear notice that the message was not sent or stored.</p>
        <p>Do not include passwords, financial information, health information or other sensitive personal data. The endpoint also receives normal request metadata. The production host and its logging, access, location and retention practices are not yet known and must be confirmed.</p>
        <h2>Purpose, lawful basis and recipients</h2>
        <p>The current form endpoint validates fields and discards them because delivery is not configured. The business owner and counsel must confirm the applicable lawful basis, controller identity and any recipients or processors before the form is opened to production traffic. No email provider, analytics service or other application processor is configured.</p>
        <h2>Retention and security</h2>
        <p>The application has no database or message store, and this endpoint does not persist submitted form fields. The host may independently retain technical request logs; that provider and retention period are unknown. Production hosting and log controls require review before publication.</p>
        <h2>Your choices and rights</h2>
        <p>The Nigeria Data Protection Act provides data-subject rights, including rights addressed in Part VI. The correct process, point of contact and applicable rights for this operation must be confirmed. The site currently has no verified privacy contact, so it cannot yet provide a working request channel.</p>
        <h2>Cookies, analytics and changes</h2>
        <p>No analytics or advertising cookies are configured by the application. Review the selected host and production behavior before finalizing this statement. Add the effective date and a process for updating this notice after owner and legal review.</p>
      </article>
    </PageShell>
  );
}
