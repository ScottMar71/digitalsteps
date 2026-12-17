import type { Metadata } from "next";
import Link from "next/link";
import { AddonIcon } from "@/components/addon-icon";
import { CtaBand } from "@/components/cta-band";
import { ServiceKicker } from "@/components/service-icon";
import { addOns, services } from "@/content/services";
import { links } from "@/content/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "On-demand deployment training, turnkey customer onboarding packs, a fractional training partner, and train-the-trainer for SaaS, CCaaS and UCaaS channel partners. Partner rates are issued on request.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Services · Digital Steps",
    description:
      "Four service lines for channel partners: on-demand training, onboarding packs, a fractional retainer, and train-the-trainer. Rates are not published.",
    url: "/services",
  },
};

export default function ServicesPage() {
  return (
    <>
      <header className="page-hero">
        <div className="container">
          <p className="eyebrow">Services</p>
          <h1>Training your customers can use, scoped so you can sell it.</h1>
          <p className="lede">
            Four ways to use Digital Steps as your outsourced training arm. Each line is confirmed in writing before
            work starts. Partner rates are not published here, because you white-label and resell the training.
          </p>
          <nav className="anchor-nav" aria-label="Service lines">
            {services.map((service) => (
              <a key={service.id} href={`#${service.id}`}>
                {service.short}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <section className="section">
        <div className="container detail-stack">
          {services.map((service) => (
            <article key={service.id} id={service.id} className="detail-block reveal-self" data-reveal="">
              <ServiceKicker id={service.id} number={service.number} />
              <h2>{service.title}</h2>
              <p className="summary">{service.summary}</p>
              <h3>Included</h3>
              <ul>
                {service.includes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="fit">
                <strong>Best when. </strong>
                {service.fit}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-alt" aria-labelledby="addons-title">
        <div className="container">
          <div className="section-head reveal-group" data-reveal="">
            <p className="eyebrow">Optional</p>
            <h2 id="addons-title">Add-ons</h2>
            <p>
              Use these alongside a live engagement when the deployment needs something people can return to. Recorded
              walkthroughs and a quick-reference guide are already part of an onboarding pack.
            </p>
          </div>
          <div className="addon-grid">
            {addOns.map((item) => (
              <article key={item.title} className="addon-card reveal-self" data-reveal="">
                <div className="addon-head">
                  <AddonIcon id={item.id} />
                  <h3>{item.title}</h3>
                </div>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
          <div className="actions">
            <Link className="button" href={links.rateCard}>
              Request a Partner Rate Card
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
