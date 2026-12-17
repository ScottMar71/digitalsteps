"use client";

import { useEffect } from "react";
import { Logo } from "@/components/logo";
import "./globals.css";
import "./site.css";

export default function GlobalError({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  useEffect(() => {
    document.title = "Something went wrong · Digital Steps";
  }, []);

  return (
    <html lang="en-GB">
      <body>
        <main className="scene">
          <div className="scene-card">
            <Logo />
            <p className="eyebrow">Error</p>
            <h1>Something went wrong on our side.</h1>
            <p className="lede">Please try again. If it continues, email support@digital-steps.co.uk.</p>
            <div className="actions">
              <button className="button" type="button" onClick={() => retry()}>
                Try again
              </button>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
