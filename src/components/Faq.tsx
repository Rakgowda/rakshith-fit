import type { Content } from "@/content/i18n";
import { Container, SectionHeading, revealDelay } from "./ui";

export function Faq({ c }: { c: Content }) {
  const { faqs } = c;
  return (
    <section id="faq" className="py-20 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeading eyebrow={c.ui.faq.eyebrow} title={c.ui.faq.title} />
        <div data-reveal style={revealDelay(1, 120)} className="divide-y divide-line border-y border-line">
          {faqs.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex cursor-pointer items-center justify-between gap-6 text-lg font-medium">
                {f.q}
                <span
                  aria-hidden="true"
                  className="flex size-8 shrink-0 items-center justify-center rounded-full border border-line text-accent transition group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 pr-12 text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
