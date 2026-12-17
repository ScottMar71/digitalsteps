export const services = [
  {
    id: "on-demand",
    number: "01",
    title: "On-Demand Deployment Training",
    short: "On-demand",
    summary:
      "Half-day and full-day live remote sessions across EMEA, or UK on-site sessions, for end users, supervisors and administrators. Book a session against a customer go-live. There is no minimum commitment.",
    fit: "A single customer is about to go live and a retainer is more than you need.",
    includes: [
      "A half-day or full-day live session",
      "Remote delivery across EMEA, or on-site in the UK",
      "A role-based agenda for end users, supervisors or administrators",
      "Delivery in the partner’s or the customer’s own environment",
      "Scheduling against a named go-live, with no minimum commitment",
    ],
  },
  {
    id: "onboarding-packs",
    number: "02",
    title: "Turnkey Customer Onboarding Packs",
    short: "Onboarding packs",
    summary:
      "A fixed-scope pack for one deployment: discovery, a tailored agenda, live admin and end-user sessions, a recorded walkthrough, a quick-reference guide and a feedback summary. Partners quote the pack straight into a bid at a margin.",
    fit: "You want a defined scope you can place into a customer proposal.",
    includes: [
      "Discovery to confirm roles, workflows and what good adoption looks like",
      "A tailored agenda for that customer",
      "A live administrator session and a live end-user session",
      "A recorded walkthrough for people who could not attend",
      "A quick-reference guide for the tasks each role repeats",
      "A feedback summary you can share with the customer",
    ],
  },
  {
    id: "fractional",
    number: "03",
    title: "Fractional Training Partner",
    short: "Fractional partner",
    summary:
      "Monthly allocated training days, priority scheduling and ongoing collateral updates. Digital Steps becomes your outsourced training department, without permanent headcount.",
    fit: "Deployments are regular and you want training capacity without a hire.",
    includes: [
      "An agreed number of training days each month",
      "Priority scheduling around your deployment calendar",
      "A single point of contact for bookings",
      "Ongoing updates to the collateral your team reuses",
      "Capacity that scales with the pipeline, not a permanent salary",
    ],
  },
  {
    id: "train-the-trainer",
    number: "04",
    title: "Partner Team Enablement & Train-the-Trainer",
    short: "Train-the-trainer",
    summary:
      "Upskilling for your own engineers, customer success managers and sales teams: structured handovers, role-based demonstrations and adoption-focused delivery.",
    fit: "Your own people should run the next handover with a consistent method.",
    includes: [
      "A structured handover method for engineers",
      "Role-based demonstration practice for sales",
      "Adoption-focused delivery for customer success",
      "Train-the-trainer so your team can repeat the session",
      "Practical work in your own environment, not a generic slide deck",
    ],
  },
] as const;

export const addOns = [
  {
    id: "recording",
    title: "Recorded walkthroughs",
    body: "A short recording of the live path, for people who missed the session and for new starters. Included in onboarding packs, and available alongside the other service lines.",
  },
  {
    id: "guide",
    title: "Quick-reference guides",
    body: "One or two pages for a role, covering the tasks people actually repeat after go-live. Written to be used, not filed.",
  },
  {
    id: "module",
    title: "Bespoke e-learning modules",
    body: "Self-paced modules when a rollout is larger than a live cohort can cover. Scoped per engagement, for the partner’s platform and roles.",
  },
] as const;
