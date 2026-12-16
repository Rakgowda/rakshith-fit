import Image from "next/image";
import { hero, site } from "@/content/site";
import coachPhoto from "@/assets/coach.jpg";
import { Container, CheckIcon, buttonStyles } from "./ui";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* Background glow and grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 right-[-10%] size-[36rem] rounded-full bg-accent/15 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
      </div>

      <Container className="relative grid items-center gap-12 py-20 sm:py-28 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-panel px-4 py-1.5 text-sm text-muted">
            <span className="size-2 rounded-full bg-accent" />
            {hero.eyebrow} · {site.coachName}
          </p>
          <h1 className="mt-6 font-display text-5xl leading-[1.02] font-bold tracking-tight uppercase sm:text-7xl">
            {hero.title}
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted sm:text-xl">{hero.subtitle}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href={hero.primaryCta.href} className={buttonStyles.primary}>
              {hero.primaryCta.label}
              <span aria-hidden="true">→</span>
            </a>
            <a href={hero.secondaryCta.href} className={buttonStyles.secondary}>
              {hero.secondaryCta.label}
            </a>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted">
            {hero.highlights.map((h) => (
              <li key={h} className="flex items-center gap-2">
                <CheckIcon className="text-accent" />
                {h}
              </li>
            ))}
          </ul>
        </div>

        {/* Coach photo: replace src/assets/coach.jpg to change it. */}
        <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-line bg-panel">
            <Image
              src={coachPhoto}
              alt={`${site.coachName} in the gym`}
              fill
              priority
              placeholder="blur"
              sizes="(min-width: 1024px) 40vw, 384px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
          </div>
          <div className="absolute -bottom-5 -left-4 rounded-2xl border border-line bg-panel/95 p-4 shadow-xl backdrop-blur sm:-left-8">
            <p className="text-xs tracking-widest text-muted uppercase">Weekly check-in</p>
            <p className="mt-1 font-display text-2xl font-semibold uppercase">
              Plan <span className="text-accent">updated</span>
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
