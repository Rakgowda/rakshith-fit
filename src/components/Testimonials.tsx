import type { Content } from "@/content/i18n";
import { Container, SectionHeading, revealDelay } from "./ui";

export function Testimonials({ c }: { c: Content }) {
  const { testimonials } = c;
  return (
    <section id="results" className="bg-subtle py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow={c.ui.testimonials.eyebrow}
          title={c.ui.testimonials.title}
          intro={c.ui.testimonials.intro}
        />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <figure
              key={i}
              data-reveal
              style={revealDelay(i, 120)}
              className="flex flex-col rounded-3xl border border-line bg-surface p-7"
            >
              {t.placeholder ? (
                <span className="mb-4 self-start rounded-full border border-dashed border-muted/60 px-2.5 py-0.5 text-xs text-muted">
                  {c.ui.testimonials.sample}
                </span>
              ) : null}
              <p className="font-display text-2xl font-semibold text-accent uppercase">{t.result}</p>
              <blockquote className="mt-4 flex-1 text-lg leading-relaxed">“{t.quote}”</blockquote>
              <figcaption className="mt-6 border-t border-line pt-4">
                <p className="font-semibold">{t.name}</p>
                <p className="text-sm text-muted">{t.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
