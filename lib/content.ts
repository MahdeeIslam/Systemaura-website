import type { IconName } from "@/components/ui/Icon";

export const COMPANY = {
  name: "Systemaura Solutions",
  shortName: "Systemaura",
  location: "Melbourne",
  email: "systemaurasolutions@gmail.com",
  phone: "+61 413 480 902",
  phoneHref: "tel:+61413480902",
  contactName: "Aksh Sammi",
  primaryCta: "Book a Free Operational Audit",
} as const;

/* --- Primary navigation (shared Header + Footer) --- */
export const NAV = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

/* --- Trust bar (homepage) ----------------------------------------------------
   TODO: replace with real client logos. */
export const TRUST_LOGOS = [
  "GlassCube Victoria",
  "Total Joinery Supplies",
  "ACS Shopfitters",
  "Complete Kitchens",
  "VTF Cabinet Makers",
] as const;

/* --- Solutions (homepage "Solutions" section: four cards) --- */
export interface Solution {
  icon: IconName;
  title: string;
  outcome: string;
}
export const SOLUTIONS: Solution[] = [
  {
    icon: "system",
    title: "Custom Systems",
    outcome: "Tailored systems built around your workflow and operations.",
  },
  {
    icon: "automation",
    title: "Automations",
    outcome:
      "We automate repetitive tasks so your team can focus on what matters.",
  },
  {
    icon: "app",
    title: "Web Applications",
    outcome: "Powerful tools to manage jobs, teams, customers and data.",
  },
  {
    icon: "website",
    title: "Websites",
    outcome: "Modern, business websites that generate leads and build trust.",
  },
  {
    icon: "integration",
    title: "Integrations",
    outcome: "We connect your existing tools so everything works together.",
  },
];

/* --- Services (detailed breakdown on /services) --- */
export interface ServiceDetail extends Solution {
  problem: string;
  includes: string[];
  result: string;
}
export const SERVICES: ServiceDetail[] = [
  {
    icon: "system",
    title: "Custom Systems",
    outcome: "Tailored business systems built around your unique workflows.",
    problem:
      "Standard tools can force your team to work the way the software wants, not the way your business actually runs. The result is double handling, spreadsheets everywhere and information that lives in someone's head.",
    includes: [
      "A system mapped to how your jobs, quotes and orders really flow",
      "One place for your team to see the status of every job",
      "Clear roles and permissions so the right people see the right things",
      "Reporting that tells you what's making and costing you money",
    ],
    result:
      "Your whole operation runs from one source of truth, with less double handling, fewer mistakes and decisions backed by real numbers.",
  },
  {
    icon: "automation",
    title: "Automations",
    outcome:
      "We automate repetitive tasks and make everyday work run smoother.",
    problem:
      "Your best people spend hours every week on copying records, chasing updates and retyping the same information. That time is expensive and it's slowing everything down.",
    includes: [
      "Automatic customer updates at each stage of a job",
      "Quotes, invoices and reminders that send themselves",
      "Handovers between your team that happen without chasing",
      "Alerts when something needs attention so nothing slips",
    ],
    result:
      "You can spend less time on admin, your team focuses on the work that matters and customers feel looked after automatically.",
  },
  {
    icon: "app",
    title: "Web Applications",
    outcome:
      "Powerful internal tools that improve efficiency and data visibility.",
    problem:
      "Once you grow past a few people, spreadsheets and group chats stop keeping up. Nobody has a clear, live picture of what's happening across jobs and teams.",
    includes: [
      "A live dashboard of every job, order and deadline",
      "Tools your team can use on the floor, on site or on the road",
      "Live visibility for managers without asking for updates",
      "Information that's secure, backed up and always up to date",
    ],
    result:
      "Everyone works from the same live picture, managers get answers at a glance and your business can scale without losing control.",
  },
  {
    icon: "website",
    title: "Websites",
    outcome: "Business websites that generate leads and build trust.",
    problem:
      "A slow or dated website quietly costs you work. Prospects judge your business in seconds and a confusing site sends them straight to a competitor.",
    includes: [
      "A fast, modern site that loads quickly on any device",
      "Clear messaging that turns visitors into enquiries",
      "Built so you can be found by the customers searching for you",
      "Easy to update as your business changes",
    ],
    result:
      "A website that works as your best salesperson, bringing in qualified enquiries around the clock and making your business look as good as it is.",
  },
  {
    icon: "integration",
    title: "Integrations",
    outcome: "We connect your existing tools so everything works together.",
    problem:
      "Most businesses run on a patchwork of tools that don't talk to each other so the same information gets typed in three times and things fall through the gaps between them.",
    includes: [
      "Your existing tools connected so data flows automatically",
      "No more retyping the same details in different places",
      "Information kept in sync across your whole operation",
      "One reliable source of truth your team can trust",
    ],
    result:
      "Your tools work as one. Information moves on its own, you can reduce double handling and everyone sees the same current picture.",
  },
];

/* --- The Problem (homepage: five cards) --- */
export interface ProblemCard {
  icon: IconName;
  title: string;
  description: string;
}
export const PROBLEMS: ProblemCard[] = [
  {
    icon: "clock",
    title: "Manual Processes",
    description: "Routine tasks eating into productivity.",
  },
  {
    icon: "funnel",
    title: "Lost Opportunities",
    description: "Leads falling through the cracks.",
  },
  {
    icon: "eye-off",
    title: "Poor Visibility",
    description: "No live insight across jobs and teams.",
  },
  {
    icon: "scale",
    title: "Struggling to Grow",
    description: "Systems that can't keep up as the work grows.",
  },
  {
    icon: "cash",
    title: "Cash Flow Delays",
    description: "Slow invoicing and payment reminders.",
  },
];

/* --- Industries -------------------------------------------------------------
   Four industries have dedicated pages; "Shopfitting" is shown as a tile that
   points to the industries overview. */
export interface Industry {
  slug: string;
  name: string; // short label used on tiles
  icon: IconName;
  /** When false, the tile links to the /industries overview instead of a page */
  hasPage: boolean;
  headline: string;
  intro: string;
  pains: string[];
  solutions: { title: string; description: string }[];
  caseAngle: string;
}
export const INDUSTRIES: Industry[] = [
  {
    slug: "manufacturing",
    name: "Manufacturing",
    icon: "system",
    hasPage: true,
    headline: "Plan production around stock, people and quality checks.",
    intro:
      "Connect incoming orders to workshop capacity and see which batches are ready for dispatch or waiting on inspection.",
    pains: [
      "Two orders competing for the last sheet of material",
      "Rework appearing as new production in weekly reports",
      "No record of who released a batch",
      "Delivery dates promised before machine time is booked",
    ],
    solutions: [
      {
        title: "Reserve stock against orders",
        description:
          "Compare material on hand with existing reservations before committing a start date. Flag any shortfall for purchasing.",
      },
      {
        title: "Schedule each work centre",
        description:
          "Show cutting, assembly and inspection separately. Assign an operator and record actual start and finish times.",
      },
      {
        title: "Hold failed batches",
        description:
          "Record the defect, affected quantity and person responsible for the next check. Release accepted units separately where practical.",
      },
      {
        title: "Report on delays",
        description:
          "Separate waiting time from processing time and compare rework by product line before changing shift patterns.",
      },
    ],
    caseAngle:
      "If three units in a batch of twenty fail inspection, dispatch can see seventeen available. The supervisor can book a repair slot for the remaining three and check whether the customer accepts a split delivery.",
  },
  {
    slug: "glass-manufacturers",
    name: "Glass Manufacturing",
    icon: "glass",
    hasPage: true,
    headline:
      "Systems built for glass manufacturers who can't afford a remake.",
    intro:
      "Glass is unforgiving. One wrong measurement or missed update and a panel becomes a costly remake. We build systems that keep every order accurate and every customer informed, from quote to delivery.",
    pains: [
      "Tracking jobs across dozens of panels and orders on whiteboards and spreadsheets",
      "Quote errors that quietly eat your margin",
      "Breakages and remakes that are hard to trace and account for",
      "Customers calling for updates because they're left in the dark",
    ],
    solutions: [
      {
        title: "Accurate job and panel tracking",
        description:
          "Every order, panel and stage tracked in one place, so nothing gets lost between the saw and the truck.",
      },
      {
        title: "Quoting that protects your margin",
        description:
          "Consistent, fast quotes built on your real costs mean fewer errors and no more guesswork.",
      },
      {
        title: "Breakage and remake visibility",
        description:
          "Log remakes the moment they happen and see exactly what they're costing you over time.",
      },
      {
        title: "Automatic customer updates",
        description:
          "Customers are notified at each stage automatically, so your phone stops ringing for status checks.",
      },
    ],
    caseAngle:
      "For a glass manufacturer, that usually means automating job tracking, customer updates and payment reminders so there's less admin and money comes in sooner.",
  },
  {
    slug: "cabinet-makers",
    name: "Cabinet Making",
    icon: "cabinet",
    hasPage: true,
    headline: "Run every cabinet job from one clear, calm system.",
    intro:
      "Custom cabinetry lives or dies on detail. We build systems that keep every job, material order and install on track so you can take on more work without the chaos.",
    pains: [
      "Job details scattered across emails, texts and the workshop whiteboard",
      "Material orders and lead times that slip and stall installs",
      "No clear view of which jobs are profitable",
      "Installs booked in without the right information ready",
    ],
    solutions: [
      {
        title: "One home for every job",
        description:
          "Drawings, measurements, materials and dates in one place your whole team can see.",
      },
      {
        title: "Material and lead time tracking",
        description:
          "Know what's ordered, what's arrived and what's holding up an install before it becomes a problem.",
      },
      {
        title: "Job profitability at a glance",
        description:
          "See estimated versus actual cost on every job, so you quote the next one with confidence.",
      },
      {
        title: "Smoother scheduling and installs",
        description:
          "Bookings, reminders and checklists that keep installs running on time.",
      },
    ],
    caseAngle:
      "For a cabinet maker, that often means replacing whiteboards and spreadsheets with one shared job system so there's less admin and installs run smoother.",
  },
  {
    slug: "construction",
    name: "Construction",
    icon: "construction",
    hasPage: true,
    headline: "Keep every project, crew and cost under control.",
    intro:
      "Construction runs on coordination. We build systems that connect the office, the site and your subbies so jobs stay on schedule and on budget.",
    pains: [
      "Site updates trapped in phone calls and group chats",
      "Variations and costs that aren't captured until it's too late",
      "Compliance and documents scattered across folders and inboxes",
      "No live view of where each project actually stands",
    ],
    solutions: [
      {
        title: "Shared project visibility",
        description:
          "A live view of every project's progress, costs and deadlines without chasing updates required.",
      },
      {
        title: "Variation and cost capture",
        description:
          "Log variations and costs as they happen so nothing slips through and margins stay protected.",
      },
      {
        title: "Documents and compliance in order",
        description:
          "Certificates, checklists and paperwork stored and tracked, ready when you need them.",
      },
      {
        title: "Automated updates and reminders",
        description:
          "Clients, crews and subbies kept in the loop automatically at every milestone.",
      },
    ],
    caseAngle:
      "For a construction firm, that usually means a live view of every project, so variations get captured before they eat into margins.",
  },
  {
    slug: "trades",
    name: "Trades & Services",
    icon: "trades",
    hasPage: true,
    headline: "Less time on admin. More time on the tools.",
    intro:
      "When you're on the tools all day, admin happens at night. We build systems that handle scheduling, quoting and invoicing for you so you get paid faster and your evenings back.",
    pains: [
      "Quotes and invoices done after hours instead of on the job",
      "Missed reminders that cost you work",
      "Double bookings and forgotten jobs",
      "Slow payments and awkward chasing",
    ],
    solutions: [
      {
        title: "Quoting and invoicing on the spot",
        description:
          "Send a professional quote or invoice from the job in minutes, not after dinner.",
      },
      {
        title: "Scheduling that keeps you booked",
        description:
          "A clear calendar with reminders so no job or customer slips through the cracks.",
      },
      {
        title: "Automatic reminders",
        description:
          "Quotes and leads followed up for you, turning more enquiries into booked work.",
      },
      {
        title: "Faster payments",
        description:
          "Automated invoices and reminders that get money in the door without the awkward chase.",
      },
    ],
    caseAngle:
      "For a trades business, that means scheduling, quoting and invoicing can happen automatically so admin stops eating into your evenings and payments come in faster.",
  },
  {
    slug: "professional-services",
    name: "Professional services",
    icon: "briefcase",
    hasPage: true,
    headline: "Keep appointments and client documents together.",
    intro:
      "Give each engagement a clear next step from the first website enquiry to the final invoice.",
    pains: [
      "Appointment changes buried in email",
      "Staff requesting documents already supplied",
      "Drafts shared before review",
      "Finished work waiting for billing",
    ],
    solutions: [
      {
        title: "Appointment requests",
        description:
          "Route new enquiries by service and confirm availability with the responsible consultant.",
      },
      {
        title: "Document checklists",
        description:
          "Track receipt and review separately. Limit file access to the people handling the engagement.",
      },
      {
        title: "Targeted reminders",
        description:
          "Request only outstanding items and pause messages when the client asks for more time.",
      },
      {
        title: "Billing milestones",
        description:
          "When a reviewer approves a deliverable, prepare the agreed fee and reference for accounts.",
      },
    ],
    caseAngle:
      "A consultant preparing a site report can see that plans arrived yesterday but photos are outstanding. The next reminder asks only for photos and the appointment stays provisional until the consultant checks them.",
  },
  {
    slug: "retail",
    name: "Retail",
    icon: "cash",
    hasPage: true,
    headline: "Keep online orders and shop stock in step.",
    intro:
      "Coordinate customer orders, stock reservations and collection messages across your website and sales counter.",
    pains: [
      "A display item counted as available stock",
      "Online orders competing with counter sales",
      "Returns added to stock before inspection",
      "Daily sales totals that leave out refunds",
    ],
    solutions: [
      {
        title: "Reserve by location",
        description:
          "Separate sellable units from display stock, damaged returns and orders waiting for collection.",
      },
      {
        title: "Connect sales channels",
        description:
          "Check the sales system before accepting an online order and flag delayed updates.",
      },
      {
        title: "Manage collection",
        description:
          "Attach customer preferences to an order and send a collection notice after staff confirm the pick.",
      },
      {
        title: "Reconcile each day",
        description:
          "Match order references with sales and refunds. Give staff a short list of exceptions to review.",
      },
    ],
    caseAngle:
      "A customer orders the last boxed tap online while a showroom visitor considers the display model. Staff can check which unit is reserved before arranging either collection.",
  },
  {
    slug: "hospitality-and-tourism",
    name: "Hospitality and tourism",
    icon: "calendar",
    hasPage: true,
    headline: "Match booking requests to staff and capacity.",
    intro:
      "Bring website enquiries, group bookings, deposit checks and shift planning into one view for your venue or tour team.",
    pains: [
      "Group sizes changing after a deposit",
      "Bookings taken before a guide is available",
      "Staff working from yesterday’s guest list",
      "Refunds missing from the balance due",
    ],
    solutions: [
      {
        title: "Collect booking details",
        description:
          "Ask for date, group size and contact preference. Distinguish a request from a confirmed reservation.",
      },
      {
        title: "Check capacity",
        description:
          "Compare places available with staff rosters and equipment before confirming a group.",
      },
      {
        title: "Update the team",
        description:
          "Provide a current attendance list and flag changes made after the shift briefing.",
      },
      {
        title: "Match deposits",
        description:
          "Connect a booking reference to the invoice and show adjustments for cancellations or changes.",
      },
    ],
    caseAngle:
      "A group requests four extra places on a walking tour. The organiser can check guide availability, revise the balance and send the new meeting details once the change is confirmed.",
  },
  {
    slug: "shopfitting",
    name: "Shopfitting",
    icon: "shopfitting",
    hasPage: false, // tile links to /industries overview
    headline: "",
    intro: "",
    pains: [],
    solutions: [],
    caseAngle: "",
  },
];

/* Only industries that have their own page (used for static generation). */
export const INDUSTRY_PAGES = INDUSTRIES.filter((i) => i.hasPage);

/* --- The Process (homepage: four steps) --- */
export const PROCESS = [
  {
    step: "01",
    title: "Discover",
    description:
      "We look at how your business runs and find what's slowing you down.",
  },
  {
    step: "02",
    title: "Design",
    description: "We design a tailored solution and roadmap for your business.",
  },
  {
    step: "03",
    title: "Build",
    description:
      "We build, connect and automate your systems so everything works together.",
  },
  {
    step: "04",
    title: "Optimise",
    description: "We monitor performance and continuously improve results.",
  },
] as const;

/* --- Case studies -----------------------------------------------------------
   NOTE: these figures are illustrative examples until replaced with real,
   verified client numbers. */
export interface CaseStudy {
  slug: string;
  industry: string;
  problem: string[];
  solution: string[];
  result: string[];
  featured?: boolean;
}
export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "glass-manufacturing",
    industry: "Glass Manufacturing Business",
    featured: true,
    problem: [
      "Manual job tracking",
      "Customer update issues",
      "Payment reminder delays",
    ],
    solution: [
      "Automated workflow",
      "Scheduled customer updates",
      "Automated payment reminders",
    ],
    result: [
      "Reduced admin workload",
      "Improved customer communication",
      "Faster payments",
    ],
  },
  {
    slug: "cabinet-making",
    industry: "Cabinet Making Business",
    problem: [
      "Job details spread across whiteboards and texts",
      "Material delays stalling installs",
      "Unclear job profitability",
    ],
    solution: [
      "One shared job system",
      "Material and lead time tracking",
      "Estimated vs actual cost reporting",
    ],
    result: [
      "Days of admin saved each month",
      "Fewer install delays",
      "More confident quoting",
    ],
  },
  {
    slug: "construction",
    industry: "Construction Firm",
    problem: [
      "Site updates lost in group chats",
      "Variations captured too late",
      "No live view of project costs",
    ],
    solution: [
      "Shared project dashboard",
      "Live variation and cost capture",
      "Automated milestone updates",
    ],
    result: [
      "Live visibility on every project",
      "Protected margins",
      "Fewer surprises at handover",
    ],
  },
];

/* --- Why Systemaura (homepage: three points) --- */
export const WHY_POINTS = [
  {
    title: "Business First Approach",
    description: "We solve business problems, not just build software.",
  },
  {
    title: "Tailored Solutions",
    description: "Every solution is designed around your operations.",
  },
  {
    title: "Long-Term Partnership",
    description: "We keep improving your systems as your business grows.",
  },
] as const;

/* --- Outcome strip (homepage) --- */
export const OUTCOMES: { icon: IconName; label: string }[] = [
  { icon: "gauge", label: "Efficiency" },
  { icon: "automation", label: "Automation" },
  { icon: "integration", label: "Integration" },
  { icon: "growth", label: "Growth" },
  { icon: "support", label: "Support" },
];

/* --- Testimonials -----------------------------------------------------------
   TODO: replace with real testimonials. */
export interface Testimonial {
  quote: string;
  name: string;
  company: string;
}
export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "We went from chasing job updates all day to having everything in one place. Our team gets more done and customers actually notice the difference.",
    name: "Operations Manager",
    company: "Glass Manufacturing Business",
  },
  {
    quote:
      "The admin that used to swallow my evenings just… happens now. I get paid faster and I finally have a clear picture of every job.",
    name: "Owner",
    company: "Cabinet Making Business",
  },
  {
    quote:
      "They understood how we actually work before suggesting anything. It feels less like software and more like a better way to run the business.",
    name: "Director",
    company: "Construction Firm",
  },
];

/* --- Industry options for the contact form dropdown --- */
export const INDUSTRY_OPTIONS = [
  "Manufacturing",
  "Professional services",
  "Hospitality and tourism",
  "Retail",
  "Glass Manufacturing",
  "Cabinet Making",
  "Construction",
  "Shopfitting",
  "Trades & Services",
  "Other",
] as const;
