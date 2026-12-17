import Link from "next/link";
import { deploymentSteps, type DeploymentStepId } from "@/content/deployment";

function StepVisual({ id }: { id: DeploymentStepId }) {
  if (id === "discovery") {
    return (
      <div className="mock mock-list">
        <span>
          <i />
          Platform
        </span>
        <span>
          <i />
          Customer
        </span>
        <span>
          <i />
          User roles
        </span>
      </div>
    );
  }

  if (id === "plan") {
    return (
      <div className="mock mock-roles">
        <span>Administrators</span>
        <span>Supervisors</span>
        <span>End users</span>
      </div>
    );
  }

  if (id === "sessions") {
    return (
      <div className="mock mock-split">
        <span>Remote</span>
        <span>On-site</span>
      </div>
    );
  }

  if (id === "materials") {
    return (
      <div className="mock mock-files">
        <span>
          <b />
          <b />
          <em>Recording</em>
        </span>
        <span>
          <b />
          <b />
          <em>Guide</em>
        </span>
      </div>
    );
  }

  return (
    <div className="mock mock-note">
      <strong>Summary</strong>
      <span />
      <span />
      <span />
      <em>For the partner</em>
    </div>
  );
}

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
                <div className="deploy-visual" aria-hidden="true">
                  <StepVisual id={step.id} />
                </div>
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
