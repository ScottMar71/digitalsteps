import Link from "next/link";
import { deploymentSteps } from "@/content/deployment";

export function DeploymentExample() {
  return (
    <section className="section section-alt" aria-labelledby="example-title">
      <div className="container">
        <div className="section-head reveal-group" data-reveal="">
          <p className="eyebrow">Adoption packs</p>
          <h2 id="example-title">What a customer deployment could look like</h2>
          <p>One go-live, delivered as a turnkey onboarding pack.</p>
        </div>
        <ol className="deployment reveal-group" data-reveal="">
          {deploymentSteps.map((step) => (
            <li key={step.id} className="deploy-step">
              <span className="deploy-index">{step.number}</span>
              <div className="deploy-card">
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="deployment-foot">
          Already included in the{" "}
          <Link href="/services#onboarding-packs">Turnkey Customer Onboarding Pack</Link>.
        </p>
      </div>
    </section>
  );
}
