import { Schema, seo } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { CtaSection } from "@/components/sections/CtaSection";
import { IndustryList } from "@/components/sections/IndustryList";
const info = [
  "/industries",
  "Software for trades, manufacturing and services",
  "See how job tracking, quoting and scheduling can work in a workshop, on a building site or across a service team.",
] as const;
export const metadata = seo(...info);
export default function IndustriesPage() {
  return (
    <>
      <Schema path={info[0]} title={info[1]} description={info[2]} />
      <PageHero eyebrow="Industries" title={info[1]} intro={info[2]} />
      <IndustryList full />
      <CtaSection />
    </>
  );
}
