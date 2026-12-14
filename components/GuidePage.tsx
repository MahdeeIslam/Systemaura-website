import Link from "next/link";
import { Photo, scene } from "./Photo";
import { RecordVisual } from "./sections/WhatWeBuild";
import { notFound } from "next/navigation";
import { PageHero } from "./layout/PageHero";
import { Section } from "./ui/Section";
import { CtaSection } from "./sections/CtaSection";
import { guides, hubs, pathFor, type Group } from "@/lib/guides";
import { INDUSTRY_PAGES, COMPANY } from "@/lib/content";
import { seo, Schema } from "@/lib/seo";
function ArticleDate({ date }: { date: string }) {
  return (
    <time className="whitespace-nowrap" dateTime={date}>
      {new Date(date).toLocaleDateString("en-AU", {
        dateStyle: "long",
        timeZone: "UTC",
      })}
    </time>
  );
}

export function Directory({ group }: { group: Group }) {
  return (
    <Section tone="soft">
      <h2 className="font-display text-3xl font-semibold">
        {group === "services"
          ? "Explore our services"
          : "Find the step you need help with"}
      </h2>
      <div className="mt-6">
        {guides
          .filter((g) => g.group === group)
          .map((g) => (
            <Link
              prefetch={false}
              key={g.slug}
              href={pathFor(g)}
              className="indexrow"
            >
              {group === "resources" && <Photo name={scene(g.slug)} />}
              <h3 className="font-display text-xl font-semibold text-blue">
                {g.title} →
              </h3>
              {group !== "resources" && (
                <p className="leading-7 text-slate">{g.description}</p>
              )}
            </Link>
          ))}
      </div>
    </Section>
  );
}
export function Hub({ group }: { group: Group }) {
  const [title, description] = hubs[group];
  return (
    <>
      <Schema path={"/" + group} title={title} description={description} />
      <PageHero
        title={title}
        eyebrow={
          group === "resources" ? "Practical guides" : "Business workflows"
        }
        intro={description}
      />
      <Directory group={group} />
      <CtaSection />
    </>
  );
}
type Props = { params: Promise<{ slug: string }> };
export function routes(group: Group) {
  const pages = guides.filter((g) => g.group === group);
  async function get({ params }: Props) {
    const { slug } = await params;
    return pages.find((g) => g.slug === slug) ?? notFound();
  }
  return {
    generateStaticParams: () => pages.map(({ slug }) => ({ slug })),
    generateMetadata: async (props: Props) => {
      const g = await get(props);
      return seo(pathFor(g), g.title, g.description, !!g.article);
    },
    Page: async (props: Props) => {
      const g = await get(props);
      const { title, description, article, updated } = g;
      return (
        <>
          <Schema
            path={pathFor(g)}
            title={title}
            description={description}
            kind={article ? "Article" : "Service"}
            date={article?.published}
            updated={updated}
            author={article?.author}
            picture={article?.picture}
          />
          <PageHero
            visual={
              group === "solutions" ? (
                <RecordVisual slug={g.slug} />
              ) : (
                <Photo priority name={scene(g.slug)} />
              )
            }
            eyebrow={group}
            title={title}
            intro={description}
          />
          <Section tone="soft" className="!py-12">
            <nav aria-label="Breadcrumb" className="mb-10 text-sm text-slate">
              <Link href="/">Home</Link> /{" "}
              <Link
                className="capitalize text-blue underline"
                href={"/" + group}
              >
                {group}
              </Link>{" "}
              / {title}
            </nav>
            <div className="grid items-start gap-10 lg:grid-cols-[2fr_1fr]">
              <article className="max-w-3xl space-y-9">
                {article && (
                  <p className="text-sm text-slate">
                    By {article.author || COMPANY.name} · Published{" "}
                    <ArticleDate date={article.published} />
                    {updated && (
                      <>
                        {" "}
                        · Updated <ArticleDate date={updated} />
                      </>
                    )}
                  </p>
                )}
                {article && (
                  <nav aria-label="In this article">
                    {g.sections.map(([heading], i) => (
                      <a
                        key={heading}
                        href={"#part" + i}
                        className="block text-blue underline py-2"
                      >
                        {heading}
                      </a>
                    ))}
                  </nav>
                )}
                {g.sections.map(([heading, body], i) => (
                  <section id={"part" + i} key={heading}>
                    <h2 className="font-display text-2xl font-semibold">
                      {heading}
                    </h2>
                    <p className="mt-3 text-lg leading-8 text-slate">{body}</p>
                  </section>
                ))}
                {!article && (
                  <section>
                    <h2 className="font-display text-2xl font-semibold">
                      What happens in the free audit?
                    </h2>
                    <p className="mt-3 text-lg leading-8 text-slate">
                      {g.auditPrompt}
                    </p>
                  </section>
                )}
                {group === "services" && (
                  <section className="story">
                    <h2 className="text-2xl font-semibold">
                      Planning the first release
                    </h2>
                    <p>
                      Choose one job and agree on what should happen at each
                      step. Test the proposed changes with sample records before
                      moving live work across.
                    </p>
                    <div className="mt-6">
                      <RecordVisual slug={g.slug} />
                    </div>
                    <details className="mt-6 border-y border-line py-5">
                      <summary className="font-semibold">
                        What should we bring to the first conversation?
                      </summary>
                      <p>
                        {g.slug === "website-development"
                          ? "A common customer question and the fields you need to arrange a call."
                          : g.slug === "software-integration"
                            ? "The names of the two systems and a list of fields that need to match."
                            : g.slug === "business-automation"
                              ? "One routine task and an example of when someone needs to intervene."
                              : "A blank job sheet and a list of people who update it."}{" "}
                        Leave out personal details.
                      </p>
                    </details>
                  </section>
                )}
              </article>
              <aside className="border-t-4 border-blue bg-surface p-6">
                <h2 className="font-display text-xl font-semibold">
                  Related reading
                </h2>
                {g.related.map((p) => (
                  <Link
                    prefetch={false}
                    key={p}
                    href={"/" + p}
                    className="block border-b border-line py-4 font-medium text-blue hover:underline"
                  >
                    {guides.find((x) => pathFor(x) === "/" + p)?.title ||
                      INDUSTRY_PAGES.find((i) => "industries/" + i.slug === p)
                        ?.name}
                  </Link>
                ))}
                <Link
                  prefetch={false}
                  className="block pt-6 font-semibold text-blue"
                  href="/#roi-calculator"
                >
                  Estimate your admin costs →
                </Link>
                <a
                  className="mt-4 block font-semibold"
                  href={COMPANY.phoneHref}
                >
                  Call {COMPANY.phone}
                </a>
              </aside>
            </div>
          </Section>
          <CtaSection
            heading={
              article
                ? "Which step takes up most of your week?"
                : "Talk through your workflow"
            }
            sub={
              article
                ? g.auditPrompt
                : "Request a free operational audit with our Melbourne team. Please leave customer details out of your enquiry."
            }
          />
        </>
      );
    },
  };
}
