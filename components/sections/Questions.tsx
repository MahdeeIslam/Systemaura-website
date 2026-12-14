const questions = [
  [
    "How much does custom business software cost?",
    "The number of workflows, the data to move and the connections to other tools all affect cost. We can discuss a small first stage and separate the build cost from any ongoing fees.",
  ],
  [
    "Can you work with our existing software?",
    "We check what each tool lets us read and update, which permissions it needs and whether your subscription includes that access. A scheduled import may be enough.",
  ],
  [
    "Do we need to replace all our systems?",
    "Often you can keep the accounting package and change just the way approved work reaches it. We’ll look at that option first.",
  ],
  [
    "How long does a project take?",
    "A single enquiry form has fewer dependencies than moving open jobs into a new system. We can estimate timing once we know who will test it and what data needs to move.",
  ],
  [
    "Can quoting and invoicing be automated?",
    "An accepted quote can create a job. Once the work is signed off, the system can prepare an invoice for accounts to review.",
  ],
  [
    "Do you work with small businesses?",
    "Yes. Start with one task you repeat every week. We can compare the time it takes with the cost of changing it.",
  ],
  [
    "Can staff use the system on a phone?",
    "We can design mobile views for tasks such as checking an address or recording materials. Tell us if your team needs to work without a signal.",
  ],
  [
    "What happens during the free audit?",
    "Walk us through a recent job without sharing customer records. We’ll look at where work stalls and suggest a first change you could test.",
  ],
  [
    "Can we work together outside Melbourne?",
    "Yes. We’re based in Melbourne and can work remotely with businesses across Australia.",
  ],
  [
    "What happens after launch?",
    "Agree on training, maintenance, support hours and who handles changes when scoping the project. Ask about any ongoing costs before committing.",
  ],
];
export function Questions() {
  return (
    <section className="blockspace pale">
      <div className="container-x pair faq">
        <h2 className="ruled">Questions about working with us</h2>
        <div>
          {questions.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
