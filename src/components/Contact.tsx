import { contactSection, programs, site } from "@/content/site";
import { Container, SectionHeading } from "./ui";
import { ContactForm } from "./ContactForm";

export function Contact() {
  return (
    <section id="contact" className="border-t border-line/60 py-20 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow="Get started" title={contactSection.title} intro={contactSection.subtitle} />
          <div className="mt-10 space-y-4 text-muted">
            <p>
              Prefer email?{" "}
              <a href={`mailto:${site.contact.email}`} className="text-white underline decoration-accent underline-offset-4">
                {site.contact.email}
              </a>
            </p>
            <p>Coaching clients across India and abroad, from {site.city}.</p>
          </div>
        </div>
        <ContactForm
          whatsapp={site.contact.whatsapp}
          goals={contactSection.goals}
          plans={programs.map((p) => p.name)}
        />
      </Container>
    </section>
  );
}
