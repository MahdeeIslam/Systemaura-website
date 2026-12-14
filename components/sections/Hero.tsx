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
          <div className="pitch animate-rise">
            <h1>Custom software built around your business.</h1>
            <p>
              We build software, websites and automations for businesses in
              Melbourne and across Australia. Manage quotes, track jobs and cut
              down on admin.
            </p>
            <div className="actions">
              <Link className="action light" prefetch={false} href="/contact">
                <span>
                  Book a free{" "}
                  <span className="hidden sm:inline">operational </span>audit
                </span>{" "}
                <Icon name="arrow-right" size={18} />
              </Link>
              <a className="action outline" href={COMPANY.phoneHref}>
                <Icon name="phone" size={18} />
                Call us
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
