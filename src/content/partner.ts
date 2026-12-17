export const channelGap = [
  {
    number: "01",
    title: "Engineers pulled off billable work",
    body: "After signature, technical teams are asked to run ad-hoc handovers between projects. The session depends on who is free, and the time is hard to recover.",
  },
  {
    number: "02",
    title: "Slow adoption after go-live",
    body: "Customers who are not trained by role under-use the platform. Support tickets rise, the value is harder to prove, and renewal conversations start on the back foot.",
  },
  {
    number: "03",
    title: "Enterprise bids need structured training",
    body: "Larger opportunities expect a training plan. A full-time in-house team rarely pays for itself between deployments, so the capability has to be available without the headcount.",
  },
] as const;

export const partnerModels = [
  {
    title: "White-label",
    lede: "Delivered under your brand. You own the customer relationship and the margin.",
    points: [
      "Invitations, slides and guides carry your identity.",
      "We deliver as part of your team, without a separate supplier introduction.",
      "You invoice the customer and keep the commercial relationship.",
      "Our name stays off the materials unless you decide otherwise.",
    ],
  },
  {
    title: "Co-branded",
    lede: "Delivered with you as your specialist training partner. You still lead the account.",
    points: [
      "A joint introduction, then we run the learning.",
      "Useful when a bid is stronger with a named enablement specialist.",
      "Your service team remains the customer’s primary contact.",
      "Materials can carry both identities, in the balance you prefer.",
    ],
  },
] as const;

export const guardrails = [
  {
    title: "Remote live",
    body: "Microsoft Teams or Zoom, for learners across EMEA.",
  },
  {
    title: "UK on-site",
    body: "On-site delivery is available at customer sites in the UK.",
  },
  {
    title: "Small cohorts",
    body: "Up to 12 learners a session, so people can practise.",
  },
  {
    title: "Role-based",
    body: "Curricula for end users and agents, supervisors, and administrators.",
  },
  {
    title: "Their environment",
    body: "Sessions run in the partner’s or the customer’s own platform.",
  },
] as const;

export const principles = [
  {
    title: "Built for the channel",
    body: "We understand partner commercials, multi-tenant rollouts and the need to protect your customer relationship.",
  },
  {
    title: "White-label or co-branded",
    body: "We fit into your delivery model, appearing seamlessly as your own training team or as your named enablement specialist.",
  },
  {
    title: "Adoption over box-ticking",
    body: "Every session is tailored to real user roles and workflows, designed to cut post-go-live support tickets and improve retention.",
  },
  {
    title: "Straightforward and scalable",
    body: "Engage us per deployment, per customer pack or on a monthly retainer — giving you enterprise-grade training capability without permanent headcount.",
  },
] as const;
