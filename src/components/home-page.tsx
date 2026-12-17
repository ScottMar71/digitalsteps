import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { DeploymentExample } from "@/components/deployment-example";
import { EditorialImage } from "@/components/editorial-image";
import { CompareMark } from "@/components/compare-mark";
import { ServiceKicker } from "@/components/service-icon";
import { channelGap, guardrails, partnerModels } from "@/content/partner";
import { services } from "@/content/services";
import { links } from "@/content/site";

export function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <p className="eyebrow">B2B Partner Training · UK & EMEA</p>
            <h1>Your partner in technology training, enablement and adoption.</h1>
            <p className="lede">
              Digital Steps acts as the outsourced training arm for SaaS, CCaaS and UCaaS channel partners — delivering
              white-label or co-branded customer onboarding, role-based training and partner enablement without the
              overhead of an in-house training team.
            </p>
            <div className="actions">
              <Link className="button" href={links.rateCard}>
                Request a Partner Rate Card
              </Link>
              <Link className="button-quiet" href={links.services}>
                Explore Services
              </Link>
            </div>
            <p className="hero-note">Platform-agnostic across SaaS, CCaaS and UCaaS. Partner rates are issued on request.</p>
          </div>
          <div className="hero-aside">
            <EditorialImage
              src="/images/brand-steps-dark.jpg"
              alt="Frosted glass panels rising in three steps on an ink-navy ground, linked by a fine teal line."
              preload
              tone="dark"
              sizes="(max-width: 979px) calc(100vw - 2rem), 34rem"
            />
            <aside className="hero-panel" aria-label="Engagement at a glance">
              <dl>
                <div>
                  <dt>Who we work with</dt>
                  <dd>Resellers, MSPs and cloud communications partners</dd>
                </div>
                <div>
                  <dt>Where we deliver</dt>
                  <dd>UK on-site and remote live across EMEA</dd>
                </div>
                <div>
                  <dt>How you engage</dt>
                  <dd>Per go-live, customer pack, or monthly retainer</dd>
                </div>
                <div>
                  <dt>How we appear</dt>
                  <dd>White-label or co-branded</dd>
                </div>
              </dl>
            </aside>
          </div>
        </div>
      </section>

      <section className="section section-alt" aria-labelledby="gap-title">
        <div className="container">
          <div className="section-head reveal-group" data-reveal="">
            <p className="eyebrow">The channel gap</p>
            <h2 id="gap-title">Why partners bring us in</h2>
            <p>
              Smaller and mid-sized resellers, MSPs and cloud communications partners win complex technology deals, then
              meet the same constraint: customers need structured training, and a full-time training team rarely makes
              commercial sense.
            </p>
          </div>
          <div className="gap-grid">
            {channelGap.map((item) => (
              <article key={item.number} className="gap-card reveal-self" data-reveal="">
                <p className="index">{item.number}</p>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="services" aria-labelledby="services-title">
        <div className="container">
          <div className="section-head reveal-group" data-reveal="">
            <p className="eyebrow">Services</p>
            <h2 id="services-title">Four service lines</h2>
            <p>
              Engage us for one go-live, a fixed customer pack, a monthly retainer, or a programme for your own team.
              Wholesale rates stay off this website. Partners white-label and resell the training.
            </p>
          </div>
          <div className="service-grid">
            {services.map((service) => (
              <article key={service.id} className="service-card reveal-self" data-reveal="">
                <ServiceKicker id={service.id} number={service.number} />
                <h3>{service.title}</h3>
                <p>{service.summary}</p>
                <Link className="more" href={`/services#${service.id}`}>
                  What is included
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <DeploymentExample />

      <section className="section" id="how-we-partner" aria-labelledby="models-title">
        <div className="container">
          <div className="with-visual">
            <div className="section-head reveal-group" data-reveal="">
              <p className="eyebrow">Partnership</p>
              <h2 id="models-title">White-label or co-branded</h2>
              <p>
                Choose the model that fits the bid. In both cases you keep the customer relationship, and we do not contact
                your customer except as you direct.
              </p>
            </div>
            <EditorialImage
              src="/images/brand-steps-light.jpg"
              alt="Three isometric steps in ink navy, slate and teal on a pale grid."
              sizes="(max-width: 800px) calc(100vw - 2rem), 32rem"
              reveal
            />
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

      <section className="section section-alt" aria-labelledby="delivery-title">
        <div className="container">
          <div className="with-visual">
            <div className="section-head reveal-group" data-reveal="">
              <p className="eyebrow">Delivery</p>
              <h2 id="delivery-title">Delivery guardrails</h2>
              <p>Live teaching, in small groups, on the platform your customer has actually bought.</p>
            </div>
            <EditorialImage
              src="/images/editorial-remote-training.jpg"
              alt="A trainer speaking during a live remote session, with a laptop and microphone on the desk."
              sizes="(max-width: 800px) calc(100vw - 2rem), 32rem"
              reveal
            />
          </div>
          <ul className="guardrails reveal-fade" data-reveal="">
            {guardrails.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        eyebrow="Next step"
        title="Request the Partner Rate Card."
        lede="Managing Directors, Operations Directors and Service Delivery leads: tell us how you want to engage. We will send the rate card, or arrange a short discovery call. We reply within one working day."
      />
    </>
  );
}
