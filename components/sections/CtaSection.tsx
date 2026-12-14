import Link from "next/link";

/* Reusable closing CTA band for secondary pages — a navy contrast section
   (the guide reserves dark sections for moments like this). */
export function CtaSection({
  heading = "Bring a recent job to your free audit",
  sub = "Book a free Operational Audit. We’ll look at a recent job together and suggest one way to cut unnecessary admin.",
  buttonLabel = "Book a free audit",
  href = "/contact",
}: {
  heading?: string;
  sub?: string;
  buttonLabel?: string;
  href?: string;
}) {
  return (
    <section className="bg-navy blockspace">
      <div className="container-x closing">
        <div>
          <h2 className="max-w-2xl text-3xl font-bold text-white">{heading}</h2>
          <p className="mt-4 max-w-2xl leading-7">{sub}</p>
        </div>
        <Link className="action light" href={href}>
          {buttonLabel} →
        </Link>
      </div>
    </section>
  );
}
