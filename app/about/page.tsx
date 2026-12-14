import { Schema, seo } from "@/lib/seo";

import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaSection } from "@/components/sections/CtaSection";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { LogoMark } from "@/components/brand/Logo";

const VALUES = [
  {
    icon: "growth" as const,
    title: "Outcomes, not jargon",
    description:
      "We translate every feature into time saved or money made. If it doesn't move your business forward, we don't build it.",
  },
  {
    icon: "system" as const,
    title: "Operations first",
    description:
      "We map how your business actually runs before we build anything. The system serves the operation, never the other way around.",
  },
  {
    icon: "integration" as const,
    title: "Built around you",
    description:
      "No two businesses run the same way, so no two systems should either. Everything we build is shaped to fit how you work.",
  },
  {
    icon: "support" as const,
    title: "Partners for the long run",
    description:
      "We stick around and keep improving your systems as your business changes and grows.",
  },
];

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
        eyebrow="About Systemaura"
        title={
          <>
            Most agencies talk about technology.{" "}
            <span className="text-electric">We talk about your business.</span>
          </>
        }
        intro="We're a Melbourne team that believes busy businesses don't need more buzzwords. They need their day to run smoother."
      />

      {/* Story */}
      <Section tone="ink">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col gap-5 text-base leading-relaxed text-slate-soft">
            <p>
              A site measure changes. The estimator updates the quote but the
              workshop still has the old drawing. By the time the installer
              notices, the team has spent hours making the wrong part.
            </p>
            <p>
              Our Melbourne team looks for moments like this in the way a
              business handles orders, schedules and customer updates. We ask
              the people doing the work where they lose time and how they spot
              a mistake.
            </p>
            <p className="border-l-2 border-copper pl-5 text-lg font-medium text-paper">
              Before we suggest software, we trace a job from the first enquiry
              to the final payment.
            </p>
            <p>
              Sometimes a clearer handover is enough. When the same issue
              keeps coming back, we can build a shared system or connect
              the tools your team already uses.
            </p>
          </div>

          {/* Visual */}
          <Reveal>
            <div className="relative aspect-square overflow-hidden rounded-3xl border border-hair bg-gradient-to-br from-surface to-mist shadow-soft">
              <div
                className="circuit-grid absolute inset-0 opacity-70"
                aria-hidden="true"
              />
              <div
                className="glow-blue absolute -left-10 bottom-0 h-56 w-56"
                aria-hidden="true"
              />
              <div
                className="glow-copper absolute -right-8 top-8 h-48 w-48 opacity-80"
                aria-hidden="true"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <LogoMark size={140} idSuffix="-about" />
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Values */}
      <Section tone="soft">
        <SectionHeading
          eyebrow="What We Believe"
          title="How we put operations first"
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {VALUES.map((value, i) => (
            <Reveal key={value.title} delay={i * 70}>
              <Card hover className="h-full">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-copper/10 text-copper ring-1 ring-inset ring-copper/20">
                  <Icon name={value.icon} size={24} />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-soft">
                  {value.description}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      <CtaSection
        heading="Let's talk about your business"
        sub="The best way to understand how we work is to experience it. Book a free Operational Audit for practical advice with no obligation."
      />
    </>
  );
}
