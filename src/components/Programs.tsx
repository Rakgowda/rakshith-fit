import { programs } from "@/content/site";
import { Container, SectionHeading, CheckIcon, buttonStyles } from "./ui";

export function Programs() {
  return (
    <section id="programs" className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          center
          eyebrow="Programs"
          title="Pick the level of support you need"
          intro="Every plan starts with a free consult call, so you can ask anything before you commit."
        />
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {programs.map((p) => (
            <article
              key={p.name}
              className={`relative flex flex-col rounded-3xl border p-8 ${
                p.featured ? "border-accent bg-accent/[0.06] shadow-[0_0_60px_-15px] shadow-accent/40" : "border-line bg-panel"
              }`}
            >
              {p.featured ? (
                <span className="absolute -top-3 left-8 rounded-full bg-accent px-3 py-1 text-xs font-bold tracking-wide text-ink uppercase">
                  Most popular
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
                Start with a free consult
              </a>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
