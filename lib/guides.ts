export type Group = "services" | "solutions" | "resources";
export type Guide = {
  group: Group;
  slug: string;
  title: string;
  description: string;
  auditPrompt: string;
  sections: [string, string][];
  related: string[];
  updated?: string;
  article?: { published: string; author?: string; picture?: string };
  draft?: boolean;
};
export const hubs = {
  services: [
    "Software development services",
    "Choose a service to see how it works in practice.",
  ],
  solutions: [
    "Business solutions",
    "Start with the part of your day that causes delays. Explore what a tailored system could change and what to measure before you invest.",
  ],
  resources: [
    "Business automation guides",
    "Practical checks for Australian business owners comparing systems, estimating costs and planning their first automation.",
  ],
};
const catalogue: Guide[] = [
  {
    group: "services",
    slug: "business-automation",
    auditPrompt:
      "Choose a task someone repeats every morning. We’ll compare the usual steps with the exceptions that need a person to decide.",
    title: "Business automation in Melbourne",
    description:
      "Connect quoting, job updates and payment reminders so your team spends less time copying details and chasing progress.",
    sections: [
      [
        "Where does work get stuck?",
        "Follow one accepted quote. If the estimator has to email accounts, copy the job into a calendar and tell the installer where to go, each handover depends on someone remembering it.",
      ],
      [
        "Turn acceptance into a work order",
        "We can use the approved quote number to open a single job, assign a coordinator and prepare a customer update. The coordinator confirms material availability before the system offers an installation date. A second acceptance of the same quote should open the existing job.",
      ],
      [
        "What should stay manual?",
        "Keep judgement calls with staff. A deposit below the agreed amount or a revised delivery address can go into a review queue with a named owner. Start with one crew and compare minutes spent per booking and missed handovers before expanding.",
      ],
      [
        "Can we keep our calendar?",
        "Often, yes. We check whether your scheduling tool lets us read availability and write bookings safely. If it only accepts imports, a checked booking list may be a better first step.",
      ],
    ],
    related: [
      "industries/trades",
      "solutions/quoting-and-job-management",
      "services/software-integration",
      "resources/reduce-admin-costs",
    ],
  },
  {
    group: "services",
    slug: "custom-software-development",
    auditPrompt:
      "Bring a blank order form. We’ll map which details the workshop, office and installers each need to see.",
    title: "Custom software development in Melbourne",
    description:
      "Plan a business application around your orders, production stages and team permissions when standard software misses important steps.",
    sections: [
      [
        "When a job has more than one deadline",
        "A cabinet order might include a kitchen ready for installation and a vanity waiting for stone. One status for the whole job hides the delay. Splitting it into unrelated jobs makes it hard to see the margin.",
      ],
      [
        "Design the record around the work",
        "We can link individual rooms, measurements and supplier dates to one order. A workshop view lists parts cleared for cutting. Installers see the current drawing on their phones while management can compare estimated and recorded hours.",
      ],
      [
        "How do we move existing jobs?",
        "Start with a sample export. Agree which fields to keep, match duplicate customers and reconcile open balances. Trial the application with one order type and retain a readable copy of the original records until staff confirm the change.",
      ],
      [
        "Is a custom build worth it?",
        "First test whether a setting in your current system solves the problem. If staff still maintain a separate list for most orders, compare that labour and the cost of remakes with development, training and ongoing support.",
      ],
    ],
    related: [
      "industries/cabinet-makers",
      "solutions/business-operations",
      "services/software-integration",
      "resources/outgrown-excel",
    ],
  },
  {
    group: "services",
    slug: "website-development",
    auditPrompt:
      "Show us a typical enquiry with personal details removed. We’ll identify which questions your website could answer before someone calls.",
    title: "Website development in Melbourne",
    description:
      "Give customers a clear way to request a quote or appointment on mobile and route enquiries to the person who can respond.",
    sections: [
      [
        "What happens after someone taps the contact button?",
        "A visitor asking about a site measure needs to know whether you cover their suburb, what to prepare and when to expect a reply. A generic inbox can leave the estimator chasing all three details.",
      ],
      [
        "Design the enquiry around the next decision",
        "We can organise pages by service, put examples next to the relevant form and ask only for details needed to route the request. For a South East Melbourne installer, suburb and job type could determine who receives the enquiry.",
      ],
      [
        "Can customers book directly?",
        "If your calendar exposes reliable availability, we can check the slot again before confirmation and send a reference. Where travel time or access needs review, use a preferred date request and make its pending status clear.",
      ],
      [
        "How do we protect existing traffic?",
        "Before launch we inventory useful URLs, map any replacements and test forms on phones and desktops. After launch compare qualified requests with visits to each service page and check for missed calls or rejected submissions.",
      ],
    ],
    related: [
      "industries/professional-services",
      "solutions/crm-and-sales",
      "services/business-automation",
      "resources/reduce-admin-costs",
    ],
  },
  {
    group: "services",
    slug: "software-integration",
    auditPrompt:
      "List the two tools you want to connect. We’ll check which records need to move, who owns them and how quickly they need to arrive.",
    title: "Business software integration",
    description:
      "Connect your sales, scheduling and accounts tools with clear rules for record ownership, failed updates and duplicate entries.",
    sections: [
      [
        "Which system has the right address?",
        "The customer may have one billing address and several installation sites. Copying the most recent address into every field can send invoices to the wrong office. We map each field to the team responsible for it.",
      ],
      [
        "Follow an invoice across systems",
        "A completed job can prepare a draft in accounts. The finance system returns an invoice number and later a payment status. We can use that number to update the job without giving installers access to the ledger.",
      ],
      [
        "What if a tool goes offline?",
        "Keep a record of pending transfers and check for a matching invoice before retrying. An exception list lets accounts review unmatched records. Test an interruption, a credit and a partial payment before switching on routine transfers.",
      ],
      [
        "Do both tools need a live connection?",
        "A daily file may suit month end reporting. Scheduling usually needs fresher data. We check available exports, connection fees and permissions before proposing a transfer schedule.",
      ],
    ],
    related: [
      "industries/retail",
      "solutions/invoicing-and-financial-management",
      "services/custom-software-development",
      "resources/connect-business-software",
    ],
  },
  {
    group: "solutions",
    slug: "crm-and-sales",
    auditPrompt:
      "Think of a quote that went unanswered. We’ll trace who owned the next call and where the reminder belonged.",
    title: "Custom CRM and sales tracking",
    description:
      "Track enquiries from the first call to an accepted quote with a shared customer record, a clear owner and a date for the next action.",
    sections: [
      [
        "Two enquiries or one opportunity?",
        "A homeowner might call after submitting a web form. We can flag matching details for staff to review while keeping separate projects at the same address distinct.",
      ],
      [
        "Give the next call an owner",
        "Capture the source, scope and preferred contact method. When an estimator sends a quote, schedule a reminder for that person. Pause reminders as soon as the customer replies or declines. An accepted version can pass to scheduling with the original notes.",
      ],
      [
        "Where is revenue slipping away?",
        "Review quotes without a next action and count how many convert after a call. Compare by lead source and job type. Include time spent merging duplicate records when comparing the cost of a tailored CRM with your current tools.",
      ],
    ],
    related: [
      "services/website-development",
      "services/custom-software-development",
      "industries/professional-services",
      "resources/outgrown-excel",
    ],
  },
  {
    group: "solutions",
    slug: "quoting-and-job-management",
    auditPrompt:
      "Choose a recent variation. We’ll follow the agreed price from the site instructions to the invoice.",
    title: "Quoting and job management for trades",
    description:
      "Keep labour, materials, variations and installer schedules connected to the approved quote from site measure to final payment.",
    sections: [
      [
        "Protect the agreed scope",
        "When a builder changes a dimension after approval, editing the original spreadsheet can erase the price the customer accepted. Keep a dated version and calculate the additional materials and installer time separately.",
      ],
      [
        "Move the right version onto site",
        "We can turn approved items into tasks with a crew, access notes and a material check. Send a revised arrival window only after the scheduler confirms it. Hold disputed variations for review while other work continues.",
      ],
      [
        "Close the job",
        "A completion photo and sign off can trigger an accounts review. Match approved changes against invoice lines and show unpaid balances from your accounting tool. Compare time from sign off to invoice and the value of omissions caught before billing.",
      ],
    ],
    related: [
      "industries/construction",
      "industries/trades",
      "services/business-automation",
      "resources/construction-quoting",
    ],
  },
  {
    group: "solutions",
    slug: "invoicing-and-financial-management",
    auditPrompt:
      "Bring a blank invoice template. We’ll identify what can be filled from the job record and what needs approval.",
    title: "Invoice automation and payment tracking",
    description:
      "Prepare invoices from approved work and give accounts a clear view of deposits, outstanding balances and disputed items.",
    sections: [
      [
        "What is ready to bill?",
        "A completed installation may still need a signed variation. We can separate approved work from amounts awaiting evidence and link each proposed charge to its job record.",
      ],
      [
        "Keep accounts in control",
        "Prepare a draft for review in your existing accounting package where supported. Return the invoice reference to the job and check the outstanding balance before any reminder. A credit, dispute or stale payment feed should stop the message.",
      ],
      [
        "Measure the delay",
        "For one billing cycle, record minutes spent entering each invoice, days between completion and issue and corrections after sending. Earlier issue can help cash flow. Payment timing still depends on customer terms.",
      ],
    ],
    related: [
      "services/software-integration",
      "industries/construction",
      "resources/connect-business-software",
    ],
  },
  {
    group: "solutions",
    slug: "business-operations",
    auditPrompt:
      "Describe a shift that ran late. We’ll check whether staff availability, equipment or missing stock held up the work.",
    title: "Business operations and team scheduling",
    description:
      "Plan work against available staff, equipment and materials with a shared view of jobs that need attention today.",
    sections: [
      [
        "Why a full roster can hide spare capacity",
        "Three jobs may be assigned to the same machine even with a different person on each job. A roster alone cannot show which orders compete for equipment.",
      ],
      [
        "Make constraints visible",
        "We can combine approved leave, shift availability, machine bookings and stock receipts in a dispatch view. A supervisor can move a task to another qualified operator and see which delivery promises need review before confirming the change.",
      ],
      [
        "Reduce avoidable overtime",
        "Record why tasks wait at each handover. Compare paid hours lost to missing parts with hours spent on rework. If material delays dominate, connecting purchasing to the schedule may save more than adding another shift.",
      ],
    ],
    related: [
      "industries/manufacturing",
      "services/custom-software-development",
      "resources/outgrown-excel",
    ],
  },
  {
    group: "resources",
    slug: "reduce-admin-costs",
    auditPrompt:
      "Bring your weekly task totals to a free operational audit. We’ll check how much of that time could be put to another use.",
    title: "How to reduce administration costs in a small business",
    description:
      "Track your time over five days, separate recoverable time from cash savings and choose one change to test before buying software.",
    article: { published: "2026-12-14" },
    sections: [
      [
        "Start with work that happens twice",
        "Ask each person to record one repeated task for five working days. Log the trigger, time spent, destination and number of corrections. For example, reception might type a delivery address into a job sheet and dispatch might copy it again into a route planner. Count both entries but mark which one you could actually remove.",
      ],
      [
        "Price a realistic change",
        "Imagine a coordinator copying 18 orders a day at four minutes each. That is 72 minutes. If checking an import still takes one minute per order, you recover 54 minutes per day. Across five days at an illustrative labour cost of $40 an hour, that is $180 of capacity. If paid hours stay the same, the wage bill stays the same too.",
      ],
      [
        "Compare three options",
        "Try removing a redundant approval, changing a form or using an export before commissioning a connection. Include training, checking exceptions and ongoing fees. At $180 of weekly capacity, a $60 weekly tool leaves $120 before setup costs. A $1,200 setup would need ten comparable weeks to recover its value if you can use every saved minute.",
      ],
      [
        "Check the next fortnight",
        "Choose a similar mix of orders and record total staff time again. Include the time dispatch spends fixing poor addresses. If the work simply moved to another person, revise the form. If the team gained time, agree where it goes, such as calling customers with outstanding quotes.",
      ],
    ],
    related: [
      "services/business-automation",
      "resources/outgrown-excel",
      "solutions/business-operations",
    ],
  },
  {
    group: "resources",
    slug: "outgrown-excel",
    auditPrompt:
      "Tell us where your spreadsheet handover broke down. We can review a blank example during a free operational audit.",
    title: "Has your business outgrown Excel?",
    description:
      "Use a version check, a handover test and an access review to decide whether to improve your spreadsheet or replace part of it.",
    article: { published: "2026-12-14" },
    sections: [
      [
        "Find the last approved price",
        "Choose a recent variation. Ask the estimator and accounts team to locate the price sent to the customer, who approved it and which version reached the invoice. Different answers may indicate a filing problem. Try a shared location, a consistent job number and a separate record of approved versions before changing tools.",
      ],
      [
        "Test a handover without the usual operator",
        "Give a colleague a copy with fictional records. Can they move an order from received to ready for dispatch without asking which cells to edit? Write down each decision they need help with. A short checklist may fix confusing labels. Rules that depend on several other sheets or people are candidates for a guided workflow.",
      ],
      [
        "Check who needs which fields",
        "An installer may need site access instructions but have no reason to see wages or margin. List the minimum information for each role. If you regularly make and email separate copies to achieve that separation, consider a shared job record with distinct views.",
      ],
      [
        "Move one step first",
        "Keep forecasting in Excel if it works well. Trial a separate job register for active orders and export totals back to the forecasting sheet. Compare missing jobs and corrections at the next weekly meeting. Keep the previous register available for checking until totals agree.",
      ],
    ],
    related: [
      "services/custom-software-development",
      "resources/reduce-admin-costs",
      "solutions/crm-and-sales",
    ],
  },
  {
    group: "resources",
    slug: "construction-quoting",
    auditPrompt:
      "Discuss a quoting exception with our team in a free operational audit. Leave out customer details and confidential rates.",
    title: "How to automate quoting for a construction business",
    description:
      "Build a repeatable estimate, protect approvals and test variations before connecting quotes to site schedules.",
    article: { published: "2026-12-14" },
    sections: [
      [
        "Choose one repeatable job",
        "For a small fitout team, start with a standard partition. Collect the measured length, height, material specification, access hours and drawing revision. Flag missing measurements for review. A blank length should never quietly become zero.",
      ],
      [
        "Separate the rate from the quantity",
        "Give each material a unit, a supplier rate and a review date. For example, 12 metres at an illustrative $45 per metre gives $540 before labour, waste, delivery and other charges. Check that the supplier sells by the metre. If it sells in fixed lengths, round the purchase quantity to whole lengths and allow for the cutting plan.",
      ],
      [
        "Keep a record of approval",
        "Save a snapshot when the estimate goes out. If the partition moves, prepare a variation showing removed items, new costs and the effect on timing. Keep the earlier total visible. Only transfer the approved scope into a work order and check who can authorise changes.",
      ],
      [
        "Try to break the workflow",
        "Replay a normal job, one with a stale price and one with a rejected variation. Check that the normal job creates one order even if acceptance arrives twice. The stale price should require review and the rejected change should never appear on the invoice. Compare totals with a manual calculation before using the workflow on a live job.",
      ],
    ],
    related: [
      "solutions/quoting-and-job-management",
      "industries/construction",
      "resources/connect-business-software",
    ],
  },
  {
    group: "resources",
    slug: "connect-business-software",
    auditPrompt:
      "Book a free operational audit to map one transfer between your tools and decide what should happen if it fails.",
    title: "How to connect your existing business software",
    description:
      "Map a transfer between two tools, decide when information must arrive and test recovery from duplicate or interrupted updates.",
    article: { published: "2026-12-14" },
    sections: [
      [
        "Write a transfer agreement",
        "Take one event, such as a job being signed off. On a single sheet list the source field, destination field, format, owner and what happens if the value is missing. For a job number such as 0042, use text in both tools so an import keeps the leading zeros.",
      ],
      [
        "Choose the simplest timing that works",
        "If accounts reviews drafts each morning, a checked daily export might be enough. If customers choose a time slot online, delays can cause two people to request the same appointment. Ask the provider whether availability can be checked and reserved together and what access your subscription includes.",
      ],
      [
        "Test a lost confirmation",
        "In a test environment, send a fictional job and assume the response never arrived. Look up the job reference in the destination before trying again. If you cannot tell whether a draft exists, route the item to a person. Automatic retries without a reliable match can create duplicate invoices.",
      ],
      [
        "Reconcile and hand over",
        "At the end of the trial, compare record counts and amounts in both systems. Ten transfers and ten drafts can still hide a duplicate and a missing job. Match each reference individually. Assign someone to review exceptions, document how to pause transfers and remove temporary access once testing ends.",
      ],
    ],
    related: [
      "services/software-integration",
      "solutions/invoicing-and-financial-management",
      "resources/construction-quoting",
    ],
  },
];
export const guides = catalogue.filter((g) => !g.draft);
export const pathFor = (g: Guide) => "/" + g.group + "/" + g.slug;
