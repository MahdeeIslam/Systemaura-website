import { Directory } from "@/components/GuidePage";
import { Schema, seo } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { CtaSection } from "@/components/sections/CtaSection";
import { SERVICES } from "@/lib/content";
import { Photo } from "@/components/Photo";
const info = [
  "/services",
  "Software development services in Melbourne",
  "Explore custom systems, web applications, business automation and integrations for teams in Melbourne and across Victoria.",
] as const;
export const metadata = seo(...info);
export default function ServicesPage() {
  return (
    <>
      <Schema path={info[0]} title={info[1]} description={info[2]} />
      <PageHero
        eyebrow="Services"
        title={info[1]}
        intro={info[2]}
        visual={<Photo name="plans" priority />}
      />
      <Directory group="services" />
      <section className="container-x blockspace story">
        <h2 className="ruled mb-8">What a project can include</h2>
        {SERVICES.map((s) => (
          <details key={s.title} className="border-b border-line py-5">
            <summary className="text-xl font-semibold">{s.title}</summary>
            <p>{s.problem}</p>
            <ul>
              {s.includes.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
            <p>{s.result}</p>
          </details>
        ))}
      </section>
      <CtaSection />
    </>
  );
}
