import type { Metadata } from "next";
import { PageHead } from "@/components/prose-page";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How Digital Steps uses personal information when you enquire, or when we deliver partner training.",
  alternates: { canonical: "/privacy" },
};

const updated = "17 December 2026";

export default function PrivacyPage() {
  return (
    <>
      <PageHead
        kicker="Privacy"
        title="How we look after information."
        lede="We collect what we need to reply to partner enquiries and to deliver training. We do not sell personal information."
      />
      <section className="prose-section">
        <div className="container">
        <div className="narrow prose">
          <p className="updated">Last updated {updated}</p>

          <h2>Who we are</h2>
          <p>
            {site.name} provides technology training, enablement and adoption services to channel partners. For the
            information described here, {site.name} is the data controller. Contact{" "}
            <a href={`mailto:${site.email}`}>{site.email}</a>.
          </p>

          <h2>What we collect and why</h2>
          <ul>
            <li>
              <strong>When you enquire:</strong> your name, organisation, work email, phone number if you give one, the
              type of enquiry, and whatever you write in the message. We use this to reply and, where you ask, to send
              the Partner Rate Card or arrange a conversation. Legal basis: legitimate interest in answering business
              enquiries, and steps towards a contract.
            </li>
            <li>
              <strong>When we work together:</strong> business contact details, scheduling information, invoicing
              details, and notes about the engagement. Legal basis: performance of a contract, and legal obligations for
              accounting records.
            </li>
            <li>
              <strong>During delivery:</strong> a session may show information already in the partner’s or customer’s
              system. We use what we see only to run that session. We do not copy it, export it, or keep it afterwards.
            </li>
            <li>
              <strong>When you visit this website:</strong> the host records standard technical logs, such as IP address
              and pages requested, for security and reliability. We do not use advertising or tracking cookies. See our{" "}
              <a href="/cookies">cookie notice</a>.
            </li>
          </ul>

          <h2>Who we share it with</h2>
          <p>
            Only the services required to run the business: the email provider that delivers enquiry messages, the host
            of this website, and accounting software for invoices. Each acts under its own data protection terms. We do
            not sell personal information or share it for other people’s marketing.
          </p>

          <h2>How long we keep it</h2>
          <p>
            Enquiries that do not become an engagement are deleted within 12 months. Engagement and invoice records are
            kept for the relationship and then for six years to meet accounting rules, then deleted.
          </p>

          <h2>Your rights</h2>
          <p>
            You can ask to see the information we hold about you, correct it, delete it, restrict how we use it, or
            object to our use of it. Email <a href={`mailto:${site.email}`}>{site.email}</a>. We respond within one
            month. You can also complain to the Information Commissioner’s Office at ico.org.uk.
          </p>

          <h2>Children</h2>
          <p>Our services are provided to businesses. This website is not directed at children.</p>

          <h2>Changes</h2>
          <p>If we change this notice we will update the date above.</p>
        </div>
        </div>
      </section>
    </>
  );
}
