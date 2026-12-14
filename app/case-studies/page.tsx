import { Schema, seo } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { CtaSection } from "@/components/sections/CtaSection";
import { CASE_STUDIES } from "@/lib/content";
import { Photo } from "@/components/Photo";
const info = [
  "/case-studies",
  "Business automation examples",
  "Explore illustrative workflows for glass manufacturers, cabinet makers and builders, from quoting to customer updates and payment reminders.",
] as const;
export const metadata = seo(...info);
export default function CaseStudiesPage() {
  return (
    <>
      <Schema path={info[0]} title={info[1]} description={info[2]} />
      <PageHero
        eyebrow="Illustrative examples"
        title="When a job changes after approval"
        intro="Follow a glass order, a cabinet build and a construction job. These scenarios illustrate possible improvements and do not report client results."
      />
      {CASE_STUDIES.map((s, i) => (
        <section
          key={s.slug}
          className={"blockspace " + (i === 1 ? "pale" : "")}
        >
          <div className="container-x pair story">
            <div>
              <h2 className="ruled mb-6">{s.industry}</h2>
              <Photo
                name={
                  i === 0 ? "measure" : i === 1 ? "joinery" : "construction"
                }
              />
            </div>
            <div>
              {(
                [
                  ["Problem", s.problem],
                  ["Proposed workflow", s.solution],
                  ["Potential benefit", s.result],
                ] as const
              ).map(([title, items]) => (
                <div className="mb-6" key={title}>
                  <h3>{title}</h3>
                  <ul>
                    {items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}
      <CtaSection />
    </>
  );
}
