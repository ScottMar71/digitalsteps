import type { Metadata } from "next";
import { PageHead } from "@/components/prose-page";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Terms",
  description:
    "The terms on which Digital Steps provides technology training, enablement and adoption services to channel partners.",
  alternates: { canonical: "/terms" },
};

const updated = "17 December 2026";

export default function TermsPage() {
  return (
    <>
      <PageHead
        kicker="Terms"
        title="Terms for partner training."
        lede="These terms apply when you ask Digital Steps to deliver training, enablement or adoption work. If anything is unclear, ask before you confirm and we will explain it."
      />
      <section className="prose-section">
        <div className="container">
        <div className="narrow prose">
          <p className="updated">Last updated {updated}</p>

          <h2>1. Who you are dealing with</h2>
          <p>
            “We” and “us” means {site.name}. “You” means the business booking our services. Contact{" "}
            <a href={`mailto:${site.email}`}>{site.email}</a>.
          </p>

          <h2>2. Scope and rates</h2>
          <p>
            This website describes our service lines. It does not publish partner rates. Before work starts we confirm
            the scope, timing and fee in writing. An email is enough. The Partner Rate Card, and any written
            confirmation, are confidential to you. Your acceptance of that confirmation forms the agreement.
          </p>

          <h2>3. Payment</h2>
          <ul>
            <li>We invoice businesses. Payment is due within {site.policies.invoiceDays} days unless the confirmation says otherwise.</li>
            <li>A monthly retainer is billed in advance and can be ended by either side with {site.policies.retainerNotice}’s notice.</li>
          </ul>

          <h2>4. Cancellations and changes</h2>
          <ul>
            <li>
              <strong>Live sessions:</strong> please give at least {site.policies.cancellationNotice}’ notice to move or
              cancel. With less notice we may charge for the session, because the time cannot be offered elsewhere. If
              we have to cancel, we offer a new date or a refund of what you paid for that session.
            </li>
            <li>
              <strong>Engagements:</strong> you can stop a piece of work. You pay for the work completed, and we hand
              over what has been produced.
            </li>
            <li>If something urgent changes, tell us as soon as you can and we will be reasonable.</li>
          </ul>

          <h2>5. How delivery works</h2>
          <p>
            Sessions are live, remote across EMEA or on-site in the UK, for the roles we agree. We teach in your
            environment or your customer’s, on the platform they use. You arrange access and the right to have us there.
            Cohorts are kept small, up to 12 learners, unless we agree otherwise in writing.
          </p>

          <h2>6. White-label and co-branded work</h2>
          <p>
            Where we agree to work white-label, we deliver under your identity and do not present ourselves as a
            separate supplier. Where we work co-branded, we are introduced as your training partner. In both cases you
            remain responsible for the customer relationship. We contact your customer only as you direct.
          </p>

          <h2>7. Our responsibilities</h2>
          <p>
            We will do the work with reasonable care and skill, and we will say so if something sits outside what we can
            do well. Training cannot guarantee a particular adoption result, because that also depends on how the
            customer uses the platform after the session.
          </p>

          <h2>8. Your responsibilities</h2>
          <ul>
            <li>Give us an accurate brief, and access to the environment, in time for the session.</li>
            <li>Make sure you have the right to share any materials, data or system access you give us.</li>
            <li>Keep your own copies of customer configurations. We do not take backups of customer tenants.</li>
          </ul>

          <h2>9. Materials</h2>
          <p>
            Materials we produce for an engagement belong to you once paid for, for use with that engagement and your
            team. We keep our general methods and reusable frameworks, which do not identify you or your customer. We do
            not publish customer names, environments or partner rates without your written agreement.
          </p>

          <h2>10. Third-party platforms</h2>
          <p>
            Microsoft Teams, Zoom, and the customer’s technology platform are provided by others, under their terms. We
            are not the supplier of those platforms.
          </p>

          <h2>11. Liability</h2>
          <p>
            Nothing in these terms limits liability that the law does not allow us to limit. Otherwise our total
            liability for a claim is limited to the amount you paid us for the work the claim relates to. We are not
            liable for indirect losses, such as lost profits.
          </p>

          <h2>12. Law</h2>
          <p>
            If something goes wrong, tell us and we will try to put it right. These terms are governed by the law of
            England and Wales.
          </p>
        </div>
        </div>
      </section>
    </>
  );
}
