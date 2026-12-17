import Link from "next/link";
import { Logo } from "@/components/logo";
import { footerLegal, nav, site } from "@/content/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link href="/" aria-label="Digital Steps, home">
              <Logo tone="dark" />
            </Link>
            <p className="footer-lead">{site.strapline}</p>
            <p className="footer-meta">
              <a href={`mailto:${site.email}`}>{site.email}</a>
              <br />
              {site.coverageDetail}
            </p>
          </div>
          <nav aria-label="Pages">
            <h2>Pages</h2>
            <ul>
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Company">
            <h2>Company</h2>
            <ul>
              {footerLegal.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
              <li>
                <a href={site.linkedin} rel="noopener noreferrer" target="_blank">
                  LinkedIn
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            </ul>
          </nav>
        </div>
        <div className="footer-bottom">
          <span>
            © {year} {site.name}
          </span>
          <span>{site.coverage}</span>
        </div>
      </div>
    </footer>
  );
}
