import type { Content } from "@/content/i18n";
import { Container, SectionHeading, revealDelay } from "./ui";

export function HowItWorks({ c }: { c: Content }) {
  const { steps } = c;
  return (
    <section id="how-it-works" className="bg-subtle py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow={c.ui.howItWorks.eyebrow} title={c.ui.howItWorks.title} intro={c.ui.howItWorks.intro} />
        <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li
              key={step.title}
              data-reveal
              style={revealDelay(i)}
              className="rounded-2xl border border-line bg-surface p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_-20px_rgb(0_0_0/0.2)]"
            >
              <span className="font-display text-5xl font-bold text-accent">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
