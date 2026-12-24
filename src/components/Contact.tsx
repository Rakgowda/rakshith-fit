import { instagramHandle, site } from "@/content/site";
import { fill, type Content } from "@/content/i18n";
import { Container, InstagramIcon, SectionHeading } from "./ui";
import { ContactForm } from "./ContactForm";

export function Contact({ c }: { c: Content }) {
  const { contactSection, programs } = c;
  return (
    <section id="contact" className="border-t border-line/60 py-20 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow={c.ui.contact.eyebrow} title={contactSection.title} intro={contactSection.subtitle} />
          <div data-reveal className="mt-10 space-y-4 text-muted">
            <p>
              {c.ui.contact.preferEmail}{" "}
              <a
                href={`mailto:${site.contact.email}`}
                className="text-fg underline decoration-accent underline-offset-4"
              >
                {site.contact.email}
              </a>
            </p>
            {site.contact.instagram ? (
              <p className="flex items-center gap-2">
                <InstagramIcon className="text-accent" />
                <span>
                  {c.ui.contact.instagram}{" "}
                  <a
                    href={site.contact.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-fg underline decoration-accent underline-offset-4"
                  >
                    {instagramHandle}
                  </a>
                </span>
              </p>
            ) : null}
            <p>{fill(c.ui.contact.from, { city: c.text.city })}</p>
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
