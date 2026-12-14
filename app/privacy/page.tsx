import { Schema, seo, live } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/ui/Section";
import { Consent } from "@/components/Metrics";
import { COMPANY } from "@/lib/content";
const title = "Privacy and website terms";
const description =
  "How Systemaura Solutions handles audit requests, optional analytics and questions about your information.";
export const metadata = seo("/privacy", title, description);
export default function Privacy() {
  return (
    <>
      <Schema title={title} description={description} path="/privacy" />
      <PageHero
        eyebrow="Systemaura Solutions"
        title={title}
        intro={description}
      />
      <Section tone="soft">
        <div className="max-w-2xl space-y-5 leading-7">
          <h2 className="font-display text-2xl font-semibold">
            Requesting an audit
          </h2>
          <p>
            We use your name, contact details, business information and message
            to respond and plan your audit. Web3Forms processes submissions for
            delivery to our email inbox. Our hosting provider Vercel may log
            technical information such as your IP address when you visit.
            Providers may process information outside Australia.
          </p>
          <p>
            Please leave out passwords, customer records and sensitive
            documents. You can also call {COMPANY.phone}. To request access,
            correction or deletion of your details or raise a privacy concern,
            email{" "}
            <a
              className="text-blue underline break-all"
              href={"mailto:" + COMPANY.email}
            >
              {COMPANY.email}
            </a>
            .
          </p>
          <h2 className="font-display text-2xl font-semibold">
            Optional measurement
          </h2>
          <p>
            Analytics is off by default. If enabled with your permission, Google
            Analytics uses cookies to measure pages visited, contact clicks,
            calculator interactions, page performance and successful requests.
            We exclude form contents. Your choice is saved in this browser. You
            can withdraw permission here and remove existing cookies in your
            browser settings.
          </p>
          {live && <Consent />}
          <h2 className="font-display text-2xl font-semibold">
            Using this site
          </h2>
          <p>
            Our examples illustrate possible workflows. Calculator figures
            estimate the cost of time at the rates you enter. Actual savings
            depend on implementation costs and how you use the time recovered. A
            request starts a conversation. Project scope, timing and fees
            require a separate agreement.
          </p>
        </div>
      </Section>
    </>
  );
}
