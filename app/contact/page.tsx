import { Schema, seo } from "@/lib/seo";
import { Audit } from "@/components/sections/Audit";
const title = "Book a free operational audit";
const description =
  "Contact Systemaura Solutions in Melbourne to discuss manual work, software and automation. Request a free operational audit by phone or online.";
export const metadata = seo("/contact", title, description);
export default function Contact() {
  return (
    <>
      <Schema path="/contact" title={title} description={description} />
      <Audit page />
    </>
  );
}
