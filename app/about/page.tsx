import { Schema, seo } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { CtaSection } from "@/components/sections/CtaSection";
import { Photo } from "@/components/Photo";
import Link from "next/link";
const info = [
  "/about",
  "Our Melbourne software team",
  "Meet Systemaura Solutions and learn how we map your day, identify costly manual work and plan software around your business.",
] as const;
export const metadata = seo(...info);
export default function AboutPage() {
  return (
    <>
      <Schema path={info[0]} title={info[1]} description={info[2]} />
      <PageHero
        eyebrow="About Systemaura Solutions"
        title="Software development in Melbourne"
        intro="We build software for teams that quote, schedule and deliver work across Melbourne and beyond."
        visual={<Photo name="office" priority />}
      />
      <section className="container-x pair blockspace story">
        <h2 className="ruled">Why we ask to see a recent job</h2>
        <div>
          <p>
            A quote tells us what you agreed to deliver. The notes in the margin
            often tell us more. Who confirmed the new measurements? Did the
            installer get the revision? Did accounts bill for the extra work?
          </p>
          <p>
            We trace those decisions with the people who make them. Sometimes
            the best first step is a change to a form you already use. If a new
            system makes sense, we agree on a small part of the job to test
            first.
          </p>
          <Link href="/case-studies" className="read">
            See examples from three trades →
          </Link>
        </div>
      </section>
      <CtaSection />
    </>
  );
}
