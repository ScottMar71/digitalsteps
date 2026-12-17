import type { Metadata } from "next";
import { HomePage } from "@/components/home-page";
import { site } from "@/content/site";

export const metadata: Metadata = {
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: `${site.name} · ${site.strapline}`,
    description: site.description,
    url: "/",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  email: site.email,
  description: site.description,
  areaServed: ["United Kingdom", "EMEA"],
  sameAs: [site.linkedin],
  knowsAbout: [
    "SaaS training",
    "CCaaS training",
    "UCaaS training",
    "customer onboarding",
    "partner enablement",
  ],
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <HomePage />
    </>
  );
}
