import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { CompareMark } from "@/components/compare-mark";
import { ServiceKicker } from "@/components/service-icon";
import { partnerModels } from "@/content/partner";
import { services } from "@/content/services";
import { links } from "@/content/site";

export const metadata: Metadata = {
  title: "How we partner",
  description:
    "Work with Digital Steps white-labelled under your brand or co-branded as your training partner. You keep the customer relationship. Partner rates are issued on request.",
  alternates: { canonical: "/how-we-partner" },
  openGraph: {
    title: "How we partner · Digital Steps",
    description:
      "White-label or co-branded training for SaaS, CCaaS and UCaaS channel partners across the UK and EMEA.",
    url: "/how-we-partner",
  },
};

export default function HowWePartnerPage() {
  return (
    <>
      <header className="page-hero">
        <div className="container">
          <p className="eyebrow">How we partner</p>
          <h1>Your training arm, inside your delivery model.</h1>
          <p className="lede">
            Digital Steps works with resellers, MSPs and cloud communications partners. We fit the way you already sell
            and deliver, across the UK and EMEA, without asking you to build a training department.
          </p>
        </div>
      </header>

      <section className="section" aria-labelledby="models-title">
        <div className="container">
          <div className="section-head reveal-group" data-reveal="">
            <p className="eyebrow">Two models</p>
            <h2 id="models-title">White-label or co-branded</h2>
            <p>Pick the one the customer, and the bid, actually need. You can use both across a book of business.</p>
          </div>
          <div className="compare-grid">
            {partnerModels.map((model) => (
              <article
                key={model.title}
                className={`compare-card reveal-self ${model.title === "White-label" ? "compare-white" : "compare-co"}`}
                data-reveal=""
              >
                <h3>{model.title}</h3>
                <p>{model.lede}</p>
                <ul>
                  {model.points.map((point) => (
                    <li key={point}>
                      <CompareMark />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt" aria-labelledby="engage-title">
        <div className="container">
          <div className="section-head reveal-group" data-reveal="">
            <p className="eyebrow">Ways to engage</p>
            <h2 id="engage-title">Start with one go-live, or put the capacity on retainer.</h2>
            <p>
              Most partners begin with a single customer deployment. Packs and a monthly retainer follow once the model
              is proven. Nothing here is a published rate.
            </p>
          </div>
          <div className="service-grid">
            {services.map((service) => (
              <article key={service.id} className="service-card reveal-self" data-reveal="">
                <ServiceKicker id={service.id} number={service.number} />
                <h3>{service.title}</h3>
                <p>{service.fit}</p>
                <Link className="more" href={`/services#${service.id}`}>
                  See this service
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="protect-title">
        <div className="container">
          <div className="section-head reveal-group" data-reveal="">
            <p className="eyebrow">What stays yours</p>
            <h2 id="protect-title">The relationship, the margin, and the rate card.</h2>
          </div>
          <ul className="plain-list reveal-fade" data-reveal="">
            <li>You remain the commercial lead. We do not contact your customer except as you direct.</li>
            <li>You keep the commercial lead, including how the customer is invoiced. The margin on training sits with you.</li>
            <li>Partner rates are confidential. We send the Partner Rate Card to the work email you give us, and we do not publish rates.</li>
            <li>Sessions run in your environment or your customer’s, on the platform they have bought.</li>
          </ul>
          <div className="actions">
            <Link className="button" href={links.rateCard}>
              Request a Partner Rate Card
            </Link>
            <Link className="button-quiet" href={links.conversation}>
              Start a conversation
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        title="Tell us how you want to show up."
        lede="White-label, co-branded, or a mix. We will send the Partner Rate Card and, where it helps, suggest a short discovery call. We reply within one working day."
      />
    </>
  );
}
