import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/page-shell";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <PageShell
      kicker="404"
      title="This page is not on the site."
      lede="The address may be out of date. The pages below are the current site."
    >
      <div className="actions">
        <Link className="button" href="/">
          Back to the homepage
        </Link>
        <Link className="button-quiet" href="/contact">
          Contact
        </Link>
      </div>
    </PageShell>
  );
}
