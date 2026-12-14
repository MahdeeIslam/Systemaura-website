import { ContactForm } from "@/components/forms/ContactForm";
import { COMPANY } from "@/lib/content";
import { Icon } from "@/components/ui/Icon";
export function Audit({ page = false }: { page?: boolean }) {
  const Heading = page ? "h1" : "h2";
  return (
    <section className="blockspace" id="audit">
      <div className="container-x auditlayout">
        <div className="story">
          <Heading className="ruled">
            {page
              ? "Book a free operational audit"
              : "Let’s talk about your business."}
          </Heading>
          <p>
            Tell us about a task that takes longer than it should. We’ll ask how
            your team handles it today, where the delays happen and which tools
            you already use.
          </p>
          <p>
            We’ll contact you to arrange a conversation and suggest a practical
            first step. There’s no obligation to proceed.
          </p>
          <a className="reach" href={COMPANY.phoneHref}>
            <Icon name="phone" />
            {COMPANY.phone}
          </a>
          <a className="reach" href={"mailto:" + COMPANY.email}>
            <Icon name="mail" />
            {COMPANY.email}
          </a>
          <p>
            Ask for {COMPANY.contactName}. Based in {COMPANY.location}, working
            with businesses across Australia.
          </p>
        </div>
        <div className="formarea">
          <h2>Request your free audit</h2>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
