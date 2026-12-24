import type { Content } from "@/content/i18n";
import { ArrowIcon, Container, SectionHeading, CheckIcon, buttonStyles, revealDelay } from "./ui";

export function Programs({ c }: { c: Content }) {
  const { programs } = c;
  return (
    <section id="programs" className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          center
          eyebrow={c.ui.programs.eyebrow}
          title={c.ui.programs.title}
          intro={c.ui.programs.intro}
        />
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {programs.map((p, i) => (
            <article
              key={p.name}
              data-reveal
              style={revealDelay(i, 120)}
              className={`relative flex flex-col rounded-3xl border p-8 transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_-24px_rgb(0_0_0/0.3)] ${
                p.featured
                  ? "border-fg bg-surface shadow-[0_16px_40px_-20px_rgb(0_0_0/0.25)]"
                  : "border-line bg-surface"
              }`}
            >
              {p.featured ? (
                <span className="absolute -top-3 left-8 rounded-full bg-fg px-3 py-1 text-xs font-bold tracking-wide text-canvas uppercase">
                  {c.ui.programs.mostPopular}
                </span>
              ) : null}
              <h3 className="font-display text-2xl font-semibold uppercase">{p.name}</h3>
              <p className="mt-2 text-muted">{p.summary}</p>
              <p className="mt-6">
                <span className="font-display text-5xl font-bold">{p.price}</span>
                <span className="ml-2 text-muted">{p.period}</span>
              </p>
              <ul className="mt-8 flex-1 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-3">
                    <CheckIcon className="mt-0.5 text-accent" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <a href="#contact" className={`${p.featured ? buttonStyles.primary : buttonStyles.secondary} mt-10`}>
                {c.ui.programs.cta}
              </a>
            </article>
          ))}
        </div>
        <p data-reveal className="mt-10 text-center text-muted">
          {c.ui.programs.quizPrompt}{" "}
          <a href="#quiz" className="group font-semibold text-fg underline-offset-4 hover:text-accent hover:underline">
            {c.ui.programs.quizLink} <ArrowIcon />
          </a>
        </p>
      </Container>
    </section>
  );
}
