/**
 * Public facts about Digital Steps. Partner rates are never published here.
 */
export const site = {
  name: "Digital Steps",
  url: "https://digital-steps.co.uk",
  strapline: "Your partner in technology training, enablement and adoption.",
  description:
    "Digital Steps is the outsourced training arm for SaaS, CCaaS and UCaaS channel partners. We deliver white-label or co-branded customer onboarding, role-based training and partner enablement, on-site in the UK and live across EMEA.",
  email: "support@digital-steps.co.uk",
  linkedin: "https://www.linkedin.com/in/scott-maryan-91908556/",
  coverage: "UK & EMEA",
  coverageDetail: "UK on-site delivery and remote live delivery across EMEA.",
  responseTime: "one working day",
  policies: {
    cancellationNotice: "24 hours",
    invoiceDays: 14,
    retainerNotice: "one month",
  },
} as const;

export const links = {
  rateCard: "/contact?topic=rate-card",
  conversation: "/contact?topic=general",
  contact: "/contact",
  services: "/services",
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/how-we-partner", label: "How We Partner" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const footerLegal = [
  { href: "/privacy", label: "Privacy" },
  { href: "/cookies", label: "Cookies" },
  { href: "/terms", label: "Terms" },
] as const;
