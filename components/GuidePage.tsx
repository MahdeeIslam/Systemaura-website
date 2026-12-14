import Link from "next/link";
import Image from "next/image";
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
          : "Where would you like to start?"}
      </h2>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {guides
          .filter((g) => g.group === group)
          .map((g) => (
            <Link
              prefetch={false}
              key={g.slug}
              href={pathFor(g)}
              className="rounded-2xl border border-line bg-surface p-7 transition hover:border-blue"
            >
              <h3 className="font-display text-xl font-semibold text-blue">
                {g.title} →
              </h3>
              <p className="mt-3 leading-7 text-slate">{g.description}</p>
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
        eyebrow={group === "resources" ? "Practical guides" : "Business workflows"}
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
          <PageHero eyebrow={group} title={title} intro={description} />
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
                {article?.picture && (
                  <Image
                    src={article.picture}
                    width={1200}
                    height={630}
                    alt=""
                  />
                )}
                {g.sections.map(([heading, body]) => (
                  <section key={heading}>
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
              </article>
              <aside className="rounded-2xl border border-line bg-surface p-7">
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
