import type { Metadata } from "next";
import { CtaBand } from "@/components/cta-band";
import { EditorialImage } from "@/components/editorial-image";
import { principles } from "@/content/partner";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Digital Steps is a specialist B2B training and enablement company working with SaaS, CCaaS and UCaaS channel partners across the UK and EMEA.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Digital Steps",
    description: site.strapline,
    url: "/about",
  },
};

export default function AboutPage() {
  return (
    <>
      <header className="page-hero">
        <div className="container">
          <p className="eyebrow">About</p>
          <h1>About Digital Steps</h1>
          <p className="lede">{site.strapline}</p>
        </div>
      </header>

      <section className="section">
        <div className="container about-layout">
          <div className="prose reveal-group" data-reveal="">
          <p>
            Digital Steps is a specialist B2B training and enablement company working with SaaS, CCaaS and UCaaS channel
            partners across the UK and EMEA.
          </p>
          <p>
            We exist to solve a common problem in the channel. Resellers, MSPs and cloud communications partners win
            complex technology deals, then face a gap after signature: customers need structured onboarding and
            role-based training to get real value from their platform, yet carrying a full-time in-house training team
            rarely makes commercial sense. Engineers end up pulled off billable projects for ad-hoc handovers, adoption
            stalls, and support desks take the strain.
          </p>
          <p>
            Digital Steps acts as your outsourced training arm. Whether delivered white-labelled under your brand or
            alongside your service team, we run live remote and UK on-site training for end users, supervisors and
            administrators, equip your own teams through train-the-trainer programmes, and create practical onboarding
            assets that drive lasting platform adoption.
          </p>
          <p className="experience">
            <span className="experience-figure" aria-hidden="true">
              16+
            </span>
            <span>
              Our approach is built on more than 16 years of senior leadership in learning, customer enablement and
              adoption across enterprise cloud contact centre, unified communications and B2B SaaS environments. We
              combine commercial channel awareness with clear, structured teaching — turning complex platforms into
              everyday tools customers actually use.
            </span>
          </p>
          </div>
          <EditorialImage
            src="/images/editorial-workshop.jpg"
            alt="A small group in a workshop, gathered around a table as a facilitator points to a laptop."
            sizes="(max-width: 800px) calc(100vw - 2rem), 34rem"
            reveal
          />
        </div>
      </section>

      <section className="section section-alt" aria-labelledby="work-title">
        <div className="container">
          <div className="section-head reveal-group" data-reveal="">
            <p className="eyebrow">How we work</p>
            <h2 id="work-title">How we work</h2>
          </div>
          <div className="principle-grid reveal-fade" data-reveal="">
            {principles.map((item) => (
              <article key={item.title} className="principle">
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Request our Partner Rate Card."
        lede="Or start a conversation about a customer go-live, a monthly retainer, or train-the-trainer for your own team. We reply within one working day."
      />
    </>
  );
}
