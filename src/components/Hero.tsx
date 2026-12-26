import { Fragment } from "react";
import Image from "next/image";
import type { Content } from "@/content/i18n";
import { fill } from "@/content/i18n";
import coachPhoto from "@/assets/coach.jpg";
import { ArrowIcon, Container, CheckIcon, Rich, buttonStyles } from "./ui";

// Load-in sequence: each piece rises in a little after the one before.
const RISE = "motion-safe:animate-rise";
const delay = (ms: number) => ({ animationDelay: `${ms}ms` });

export function Hero({ c }: { c: Content }) {
  const { hero } = c;
  const words = hero.title.split(" ");
  const afterTitle = 150 + words.length * 60;
  return (
    <section id="top" className="relative overflow-hidden">
      <Container className="relative grid items-center gap-12 pt-8 pb-20 sm:pt-14 sm:pb-28 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p
            style={delay(0)}
            className={`${RISE} inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-1.5 text-sm text-muted`}
          >
            <span className="size-2 rounded-full bg-accent" />
            {hero.eyebrow} · {c.text.coachName}
          </p>
          <h1 className="hero-title mt-6 font-display text-5xl leading-[1.02] font-bold tracking-tight uppercase sm:text-7xl">
            {words.map((word, i) => (
              <Fragment key={i}>
                <span style={delay(150 + i * 60)} className={`${RISE} inline-block`}>
                  {word}
                </span>
                {i < words.length - 1 ? " " : null}
              </Fragment>
            ))}
          </h1>
          <p style={delay(afterTitle)} className={`${RISE} mt-6 max-w-xl text-lg text-muted sm:text-xl`}>
            {hero.subtitle}
          </p>
          <div style={delay(afterTitle + 120)} className={`${RISE} mt-9 flex flex-col gap-3 sm:flex-row`}>
            <a href={hero.primaryCta.href} className={buttonStyles.primary}>
              {hero.primaryCta.label}
              <ArrowIcon />
            </a>
            <a href={hero.secondaryCta.href} className={buttonStyles.secondary}>
              {hero.secondaryCta.label}
            </a>
          </div>
          <ul
            style={delay(afterTitle + 240)}
            className={`${RISE} mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted`}
          >
            {hero.highlights.map((h) => (
              <li key={h} className="flex items-center gap-2">
                <CheckIcon className="text-accent" />
                {h}
              </li>
            ))}
          </ul>
        </div>

        {/* Coach photo: replace src/assets/coach.jpg to change it. */}
        <div style={delay(300)} className={`${RISE} relative mx-auto w-full max-w-sm lg:max-w-none`}>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-line bg-surface">
            <Image
              src={coachPhoto}
              alt={fill(c.ui.hero.photoAlt, { coach: c.text.coachName })}
              fill
              priority
              placeholder="blur"
              sizes="(min-width: 1024px) 40vw, 384px"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-5 -left-4 rounded-2xl motion-safe:animate-float border border-line bg-surface/95 p-4 shadow-[0_12px_30px_-12px_rgb(0_0_0/0.2)] backdrop-blur sm:-left-8">
            <p className="text-xs tracking-widest text-muted uppercase">{c.ui.hero.cardLabel}</p>
            <p className="mt-1 font-display text-2xl font-semibold uppercase">
              <Rich text={c.ui.hero.cardTitle} boldClassName="text-accent" />
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
