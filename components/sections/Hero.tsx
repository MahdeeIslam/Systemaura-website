import Link from "next/link";
import { COMPANY } from "@/lib/content";
import { Icon } from "@/components/ui/Icon";
import { Operations } from "@/components/dashboard/Operations";
export function Hero() {
  return (
    <>
      <section className="lead">
        <svg
          viewBox="0 0 1440 630"
          preserveAspectRatio="none"
          className="contours"
          aria-hidden="true"
        >
          {Array.from({ length: 17 }, (_, i) => (
            <path
              key={i}
              d={`M-30 ${465 + i * 16} Q360 ${740 + i * 6} 700 ${469 + i * 13} T1490 ${-40 + i * 25}`}
              stroke="white"
              opacity=".09"
              fill="none"
            />
          ))}
        </svg>
        <div className="container-x spread">
          <div className="pitch">
            <h1>Custom software built around your business.</h1>
            <p>
              We build personalised software, websites and automation solutions
              that reduce manual work, save time and lower business costs. Based
              in Melbourne and serving businesses across Australia, we tailor
              every solution to your business needs.
            </p>
            <div className="actions">
              <div className="audit-action-group">
                <Link className="action light" prefetch={false} href="/contact">
                  Book a free operational audit
                  <Icon name="arrow-right" size={18} />
                </Link>
              </div>
              <div className="demo-action-group">
                <Link
                  className="action light demo-action"
                  prefetch={false}
                  href="/live-demos"
                  data-demo-entry
                  aria-describedby="demo-action-note"
                >
                  Explore our live demo systems
                  <Icon name="arrow-right" size={18} />
                </Link>
                <small id="demo-action-note">
                  Discover what could work for your business.
                </small>
              </div>
              <a className="action light call-action" href={COMPANY.phoneHref}>
                <Icon name="phone" size={18} />
                Call Us
              </a>
            </div>
          </div>
          <Operations />
        </div>
      </section>
      <div className="facts">
        <ul className="container-x">
          {(
            [
              ["building", "Based in Melbourne"],
              ["website", "Serving Australia"],
              ["system", "Custom software"],
              ["calendar", "Free operational audit"],
            ] as const
          ).map(([name, text]) => (
            <li key={name}>
              <Icon name={name} size={32} />
              {text}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
