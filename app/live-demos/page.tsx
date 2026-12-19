import Image from "next/image";
import { PageHero } from "@/components/layout/PageHero";
import { CtaSection } from "@/components/sections/CtaSection";
import { Icon } from "@/components/ui/Icon";
import { Schema, seo } from "@/lib/seo";
import { demos } from "./demos";
import "./showcase.css";

const path = "/live-demos";
const title = "Interactive Business Software Demos";
const description =
  "Explore five interactive software demos from Systemaura Solutions, including CRM, quoting, invoicing, business operations and online booking. Discover personalised software for your business.";

export const metadata = seo(path, title, description);

export default function LiveDemosPage() {
  return (
    <>
      <Schema path={path} title={title} description={description} />
      <PageHero
        eyebrow="Live Demos"
        title="Experience what we can build for your business."
        intro="Explore five interactive demo systems and discover how personalised software can simplify your everyday operations. Try the features, experiment with the workflows and see what is possible for your business."
      />
      <section className="blockspace pale" aria-labelledby="demo-gallery">
        <div className="container-x">
          <h2 id="demo-gallery" className="ruled">
            Explore the demo systems
          </h2>
          <p className="demo-intro">
            These demos are examples of our capabilities, not a limit to what we
            can build. Every system we develop can be tailored to your industry,
            business processes, preferred design and unique requirements.
          </p>
          <p className="demo-intro">
            Explore on your own without registering. The demos use fictional
            data. Please use sample details when trying a workflow. Each demo
            opens in a new tab.
          </p>
          <div className="demo-gallery">
            {demos.map((demo) => (
              <article
                className="demo-card"
                key={demo.id}
                aria-labelledby={"demo-" + demo.id}
              >
                <Image
                  src={"/live-demos/" + demo.id + ".webp"}
                  alt={demo.alt}
                  width={1200}
                  height={750}
                  sizes="(max-width: 635px) 95vw, (max-width: 1023px) 46vw, 390px"
                />
                <div className="demo-card-content">
                  <h3 id={"demo-" + demo.id}>{demo.title}</h3>
                  <p>{demo.description}</p>
                  <ul>
                    {demo.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                  <a
                    className="action"
                    href={demo.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-demo-launch={demo.id}
                    aria-label={
                      "Launch live demo for " +
                      demo.title +
                      " (opens in a new tab)"
                    }
                  >
                    Launch live demo <Icon name="arrow-up-right" size={18} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CtaSection
        heading="Your business. Your personalised system."
        sub="These five demos are examples of what we can build, not limitations. We can develop completely different systems and personalise the design, features and workflows around your business needs."
        buttonLabel="Book a free operational audit"
      />
    </>
  );
}
