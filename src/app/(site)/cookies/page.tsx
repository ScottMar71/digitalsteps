import type { Metadata } from "next";
import { PageHead } from "@/components/prose-page";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Cookies",
  description: "The Digital Steps website does not use advertising or tracking cookies.",
  alternates: { canonical: "/cookies" },
};

const updated = "17 December 2026";

export default function CookiesPage() {
  return (
    <>
      <PageHead
        kicker="Cookies"
        title="This site does not track you."
        lede="There is no cookie banner because there is nothing to consent to. We do not follow visitors around the web."
      />
      <section className="prose-section">
        <div className="container">
        <div className="narrow prose">
          <p className="updated">Last updated {updated}</p>

          <h2>What cookies are</h2>
          <p>
            Cookies are small files a website can store in your browser. Some are needed for a site to work. Others are
            used to track people for advertising.
          </p>

          <h2>What this website uses</h2>
          <ul>
            <li>
              <strong>No advertising or analytics cookies.</strong> We do not use advertising pixels, social trackers, or
              a third-party analytics product.
            </li>
            <li>
              <strong>No cookie banner,</strong> because there is no optional cookie to accept or refuse.
            </li>
            <li>
              <strong>Strictly necessary technical storage only.</strong> The host may set a short-lived technical cookie
              to protect the contact form. It is not used to identify you across other sites.
            </li>
          </ul>

          <h2>Other websites</h2>
          <p>
            Links from this site, including LinkedIn, go to other websites. Those sites have their own cookie notices.
          </p>

          <h2>If this changes</h2>
          <p>
            If we add analytics we will choose a tool that does not use tracking cookies, or we will ask first and update
            this page. Questions: <a href={`mailto:${site.email}`}>{site.email}</a>.
          </p>
        </div>
        </div>
      </section>
    </>
  );
}
