"use client";

import { useEffect } from "react";
import Link from "next/link";
import { PageShell } from "@/components/page-shell";

export default function ErrorPage({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  useEffect(() => {
    document.title = "Something went wrong · Digital Steps";
  }, []);

  return (
    <PageShell
      kicker="Error"
      title="Something went wrong on our side."
      lede="Please try again. If it continues, email support@digital-steps.co.uk and we will look into it."
    >
      <div className="actions">
        <button className="button" type="button" onClick={() => retry()}>
          Try again
        </button>
        <Link className="button-quiet" href="/">
          Back to the homepage
        </Link>
      </div>
    </PageShell>
  );
}
