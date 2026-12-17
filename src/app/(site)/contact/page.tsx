import type { Metadata } from "next";
import { EnquiryForm } from "@/components/enquiry-form";
import { site } from "@/content/site";
import { isTopic } from "@/content/topics";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Request a Digital Steps Partner Rate Card, or talk to us about a customer go-live, a fractional retainer, or train-the-trainer. We reply within one working day.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact · Digital Steps",
    description: "Request the Partner Rate Card or start a conversation. UK and EMEA. Replies within one working day.",
    url: "/contact",
  },
};

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ topic?: string }> }) {
  const { topic } = await searchParams;
  const defaultTopic = isTopic(topic) ? topic : "";

  return (
    <>
      <header className="page-hero">
        <div className="container">
          <p className="eyebrow">Contact</p>
          <h1>Start a conversation.</h1>
          <p className="lede">
            Request the Partner Rate Card, tell us about an upcoming customer go-live, or ask about a retainer or
            train-the-trainer. We reply within {site.responseTime}.
          </p>
        </div>
      </header>

      <section className="contact-wrap">
        <div className="container contact-grid">
          <EnquiryForm defaultTopic={defaultTopic} />
          <aside className="contact-side reveal-self" data-reveal="" aria-label="How to reach us">
            <div>
              <h2>Email</h2>
              <p>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </p>
            </div>
            <div>
              <h2>Coverage</h2>
              <p>{site.coverageDetail}</p>
            </div>
            <div>
              <h2>What happens next</h2>
              <p>
                We reply within {site.responseTime}. If you asked for the Partner Rate Card, we send it by email. Where a
                programme needs scoping, we suggest a short discovery call. Nothing is scheduled until you confirm it.
              </p>
            </div>
            <div>
              <h2>Useful to include</h2>
              <p>
                The service line you have in mind, whether delivery should be white-label or co-branded, the timing of
                the next go-live, and who the learners are.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
