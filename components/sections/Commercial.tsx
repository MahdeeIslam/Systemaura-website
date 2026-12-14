import Link from "next/link";
import { Photo } from "../Photo";
import { Reveal } from "../ui/Reveal";
export function Introduction() {
  return (
    <section className="blockspace">
      <div className="container-x pair">
        <div className="story">
          <h2 className="ruled">How many times do you enter the same job?</h2>
          <p>
            The estimator writes a quote. The office copies it into a
            spreadsheet. An installer gets the details by text. Then a
            measurement changes.
          </p>
          <p>
            At Systemaura Solutions, we trace a job from the first call through
            to payment. We look for places where one shared record could save
            your team from copying details or chasing the latest version.
          </p>
          <Link prefetch={false} className="read" href="/about">
            About Systemaura →
          </Link>
        </div>
        <Photo name="plans" />
      </div>
    </section>
  );
}
export function Process() {
  const steps = [
    [
      "Understand the work",
      "Walk through a real task with the people who do it.",
    ],
    [
      "Find the delay",
      "Identify repeated entries, missed approvals and work that waits.",
    ],
    [
      "Plan the change",
      "Agree on the scope, connections and checks your team needs.",
    ],
    [
      "Build and test",
      "Try a routine job, a last minute change and a cancellation.",
    ],
    [
      "Introduce the system",
      "Help staff get started and agree on ongoing support.",
    ],
  ];
  return (
    <section className="blockspace" id="how-it-works">
      <div className="container-x pair process">
        <div className="story">
          <h2 className="ruled">How we work with your team</h2>
          <p>
            Start with a single handover. For example, accepting a quote could
            create the job and alert the scheduler. Your team still decides when
            to send an installer.
          </p>
          <Link prefetch={false} className="read" href="/case-studies">
            See examples of problems we solve →
          </Link>
        </div>
        <ol>
          {steps.map(([name, text], i) => (
            <li key={name}>
              <Reveal delay={i * 45}>
                <span>0{i + 1}</span>
                <div>
                  <h3>{name}</h3>
                  <p>{text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
export function Benefits() {
  return (
    <section className="benefit">
      <Photo name="construction" wide />
      <div className="container-x">
        <h2>Give the office and the crew the same plan.</h2>
        <p>
          When a customer approves a change, the estimator, site supervisor and
          accounts team can all work from the same details.
        </p>
        <Link
          className="action light"
          prefetch={false}
          href="/solutions/quoting-and-job-management"
        >
          Explore quoting and jobs →
        </Link>
      </div>
    </section>
  );
}
