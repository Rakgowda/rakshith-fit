import { steps } from "@/content/site";
import { Container, SectionHeading } from "./ui";

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-subtle py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="How it works"
          title="Coaching that fits in your phone"
          intro="No commute to a studio and no fixed slots. You train when it suits you, and I stay with you all week."
        />
        <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.title} className="rounded-2xl border border-line bg-surface p-6">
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
