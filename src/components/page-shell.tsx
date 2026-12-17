import type { ReactNode } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export function PageShell({
  kicker,
  title,
  lede,
  children,
}: {
  kicker: string;
  title: string;
  lede: string;
  children?: ReactNode;
}) {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" className="scene" tabIndex={-1}>
        <div className="scene-card">
          <p className="eyebrow">{kicker}</p>
          <h1>{title}</h1>
          <p className="lede">{lede}</p>
          {children}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
