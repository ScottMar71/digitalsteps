import Link from "next/link";
import { links } from "@/content/site";

export function CtaBand({
  eyebrow = "Partner enquiries",
  title = "Request the Partner Rate Card.",
  lede = "Managing Directors, Operations Directors and Service Delivery leads use Digital Steps when they need enterprise-grade training without a permanent training team.",
}: {
  eyebrow?: string;
  title?: string;
  lede?: string;
}) {
  return (
    <section className="cta-band" aria-label={title}>
      <div className="container reveal-group" data-reveal="">
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        <p>{lede}</p>
        <div className="actions">
          <Link className="button" href={links.rateCard}>
            Request a Partner Rate Card
          </Link>
          <Link className="button-quiet" href={links.conversation}>
            Start a conversation
          </Link>
        </div>
      </div>
    </section>
  );
}
