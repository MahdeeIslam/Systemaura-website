import Link from "next/link";
import { Choice } from "./Choice";
import { Icon, type IconName } from "@/components/ui/Icon";
const options: [
  string,
  string,
  string,
  string,
  string[],
  IconName,
  string[],
][] = [
  [
    "Custom software",
    "One order, several deadlines",
    "A kitchen may be ready for installation while the vanity is waiting on stone. Keep one order and track the rooms separately.",
    "services/custom-software-development",
    [
      "Attach the current drawings",
      "Reserve materials by room",
      "Check which rooms can ship",
    ],
    "system",
    [
      "Order 1047",
      "Kitchen|Ready to install",
      "Vanity|Awaiting stone",
      "Laundry|In production",
    ],
  ],
  [
    "Automation",
    "What happens when a quote is accepted?",
    "Let one approval start the next steps. Your coordinator can check access and materials before offering a date.",
    "services/business-automation",
    [
      "Create the job once",
      "Assign the coordinator",
      "Prepare a customer update",
    ],
    "automation",
    [
      "Approval workflow",
      "09:12|Quote accepted",
      "09:12|Job created",
      "09:13|Review assigned",
    ],
  ],
  [
    "CRM and sales",
    "Know who’s making the next call",
    "Connect a web enquiry with the customer’s phone call. A single history helps the estimator pick up the conversation.",
    "solutions/crm-and-sales",
    [
      "Match duplicate enquiries",
      "Give each quote an owner",
      "Pause reminders after a reply",
    ],
    "users",
    [
      "Sales activity",
      "Enquiry|Shop fitout",
      "Owner|Estimating team",
      "Next action|Call Thursday",
    ],
  ],
  [
    "Quoting and jobs",
    "Keep the approved scope in view",
    "When a customer changes a dimension, record the revision separately so the workshop knows what to build.",
    "solutions/quoting-and-job-management",
    [
      "Compare quote versions",
      "Schedule the installation",
      "Check approved extras before billing",
    ],
    "file",
    [
      "Quote 1048",
      "Base quote|$5,100",
      "Approved change|$360",
      "Revised total|$5,460",
    ],
  ],
  [
    "Invoicing",
    "See what’s ready to bill",
    "Prepare a draft from completed work. Accounts can review deposits, credits and disputed items before sending it.",
    "solutions/invoicing-and-financial-management",
    [
      "Link invoice lines to the job",
      "Check outstanding balances",
      "Stop reminders during a dispute",
    ],
    "receipt",
    [
      "Invoice summary",
      "Approved work|$5,460",
      "Deposit received|$1,000",
      "Balance due|$4,460",
    ],
  ],
  [
    "Websites",
    "Turn a visit into a useful enquiry",
    "Collect the information your team needs to arrange a site measure without a string of follow up calls.",
    "services/website-development",
    [
      "Explain the areas you cover",
      "Request a preferred time",
      "Route enquiries to the right team",
    ],
    "website",
    [
      "Site measure request",
      "Suburb|Oakleigh",
      "Preferred time|Friday morning",
      "Status|Awaiting review",
    ],
  ],
];
export function RecordVisual({ slug }: { slug: string }) {
  const [, , , , , icon, example] =
    options.find((o) => o[3].endsWith("/" + slug)) ?? options[0];
  const record =
    slug === "business-operations"
      ? [
          "Dispatch plan",
          "Delivery|Friday",
          "Stock|Reserved",
          "Driver|Awaiting allocation",
        ]
      : slug === "software-integration"
        ? [
            "Accounts sync",
            "Matched|18 records",
            "Needs review|1 record",
            "Reason|Duplicate ID",
          ]
        : example;
  return (
    <figure
      className="record"
      aria-label={"Illustrative example. " + record[0]}
    >
      <figcaption>
        <Icon name={icon} />
        {record[0]}
      </figcaption>
      {record.slice(1).map((line) => {
        const [k, v] = line.split("|");
        return (
          <div key={line}>
            <span>{k}</span>
            <strong>{v}</strong>
          </div>
        );
      })}
      <small>Example data</small>
    </figure>
  );
}
export function WhatWeBuild() {
  return (
    <section className="blockspace pale">
      <div className="container-x">
        <h2 className="ruled">What would you like to improve?</h2>
        <Choice labels={options.map((o) => o[0])}>
          {options.map(([label, title, text, path, items]) => (
            <div className="pair" key={path}>
              <div className="story">
                <h3>{title}</h3>
                <p>{text}</p>
                <ul>
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <Link prefetch={false} className="read" href={"/" + path}>
                  Explore {label.toLowerCase()} →
                </Link>
              </div>
              <RecordVisual slug={path.split("/")[1]} />
            </div>
          ))}
        </Choice>
      </div>
    </section>
  );
}
