import Link from "next/link";
import { Logo } from "@/components/logo";
import { MobileNav, NavLinks } from "@/components/nav-links";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container header-row">
        <Link href="/" className="header-logo" aria-label="Digital Steps, home">
          <Logo />
        </Link>
        <NavLinks />
        <MobileNav />
      </div>
    </header>
  );
}
