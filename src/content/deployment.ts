/** One turnkey onboarding pack, shown as a customer deployment. Not a separate offer. */
export const deploymentSteps = [
  {
    id: "discovery",
    number: "01",
    title: "Discovery call",
    body: "Understand the platform, the customer and the user roles.",
  },
  {
    id: "plan",
    number: "02",
    title: "Training plan",
    body: "Tailored for administrators, supervisors and end users.",
  },
  {
    id: "sessions",
    number: "03",
    title: "Live sessions",
    body: "Live remote or on-site training sessions.",
  },
  {
    id: "materials",
    number: "04",
    title: "Walkthroughs and guides",
    body: "Recorded walkthroughs and quick-reference guides.",
  },
  {
    id: "summary",
    number: "05",
    title: "Feedback summary",
    body: "For the partner to share with the customer.",
  },
] as const;

export type DeploymentStepId = (typeof deploymentSteps)[number]["id"];
