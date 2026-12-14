import Link from "next/link";
import { Schema, seo } from "@/lib/seo";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/layout/PageHero";
import { CtaSection } from "@/components/sections/CtaSection";
import { INDUSTRY_PAGES, INDUSTRIES } from "@/lib/content";
import { Photo, scene } from "@/components/Photo";
import { RecordVisual } from "@/components/sections/WhatWeBuild"; /* Pre-render one static page per industry that has content. */
export function generateStaticParams() {
  return INDUSTRY_PAGES.map((ind) => ({ slug: ind.slug }));
}

function getIndustry(slug: string) {
  return INDUSTRIES.find((i) => i.slug === slug && i.hasPage);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const ind = getIndustry(slug);
  if (!ind) return { title: "Industry" };
  return seo("/industries/" + slug, ind.name + " software", ind.intro);
}

export default async function IndustryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const ind = getIndustry(slug);
  if (!ind) notFound();

  return (
    <>
      <Schema
        path={"/industries/" + slug}
        title={ind.name + " software"}
        description={ind.intro}
      />
      <PageHero
        eyebrow={ind.name}
        title={ind.headline}
        intro={ind.intro}
        visual={<Photo priority name={scene(slug)} />}
      />
      <section className="container-x blockspace pair story !items-start">
        <div>
          <h2 className="ruled">Where work gets held up</h2>
          <ul>
            {ind.pains.map((p) => (
              <li key={p} className="mb-3">
                {p}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="ruled">How software can help</h2>
          {ind.solutions.map((s) => (
            <div className="mt-7" key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="pale blockspace">
        <div className="container-x pair story">
          <div>
            <h2 className="ruled">An example in practice</h2>
            <p>{ind.caseAngle}</p>
            <Link className="read" href="/solutions">
              Explore workflow solutions →
            </Link>
          </div>
          <RecordVisual
            slug={
              [
                "retail",
                "hospitality-and-tourism",
                "professional-services",
              ].includes(slug)
                ? "crm-and-sales"
                : "quoting-and-job-management"
            }
          />
        </div>
      </section>
      <CtaSection
        heading={"Talk through a recent " + ind.name.toLowerCase() + " enquiry"}
      />
    </>
  );
}
