import type { Content } from "@/content/i18n";
import { Container, SectionHeading, CheckIcon, revealDelay } from "./ui";

export function About({ c }: { c: Content }) {
  const { about } = c;
  return (
    <section id="about" className="border-t border-line/60 py-20 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-2">
        <SectionHeading eyebrow={c.ui.about.eyebrow} title={about.title} />
        <div data-reveal style={revealDelay(1, 120)}>
          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 24)} className="mb-5 text-lg leading-relaxed text-muted">
              {p}
            </p>
          ))}
          <ul className="mt-8 grid gap-3">
            {about.credentials.map((c) => (
              <li key={c} className="flex items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3">
                <CheckIcon className="text-accent" />
                {c}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
