"use client";

import { useRef, useState } from "react";
import type { Program, QuizOption } from "@/content/site";
import { fill } from "@/content/i18n";
import { track } from "./track";
import { ArrowIcon, ChatIcon, CheckIcon, buttonStyles } from "./ui";
import { useUi } from "./UiProvider";

type Props = {
  programs: Program[];
  questions: { question: string; options: QuizOption[] }[];
  whatsapp: string;
  text: {
    resultEyebrow: string;
    askLabel: string;
    bookLabel: string;
    restartLabel: string;
    whatsappIntro: string;
    whatsappOutro: string;
  };
};

const priceOf = (p: Program) => Number(p.price.replace(/[^\d.]/g, ""));

/** Adds up the answers' points and returns the best plan the budget allows. */
export function suggestProgram(programs: Program[], picked: QuizOption[]) {
  const budget = Math.min(...picked.map((o) => o.maxBudget ?? Infinity));
  const affordable = programs.filter((p) => priceOf(p) <= budget);
  // Nothing fits the budget: suggest the least expensive plan.
  const pool = affordable.length ? affordable : [...programs].sort((a, b) => priceOf(a) - priceOf(b)).slice(0, 1);
  const score = (p: Program) => picked.reduce((n, o) => n + (o.points?.[p.id] ?? 0), 0) + (p.featured ? 0.5 : 0);
  return pool.reduce((best, p) => (score(p) > score(best) ? p : best));
}

/** One question at a time, then a suggested plan with ways to get in touch. */
export function ProgramQuiz({ programs, questions, whatsapp, text }: Props) {
  const t = useUi().quiz;
  const [answers, setAnswers] = useState<number[]>([]);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const step = answers.length;
  const done = step >= questions.length;

  // Move focus to the new question or result, so screen readers follow along.
  const go = (next: number[]) => {
    setAnswers(next);
    requestAnimationFrame(() => headingRef.current?.focus({ preventScroll: true }));
  };

  const answer = (i: number) => {
    const next = [...answers, i];
    go(next);
    if (next.length === questions.length)
      track("quiz-finished", {
        plan: suggestProgram(
          programs,
          next.map((a, q) => questions[q].options[a]),
        ).id,
      });
  };

  const picked = answers.map((a, i) => questions[i].options[a]);
  const program = done ? suggestProgram(programs, picked) : null;

  const message = program
    ? [
        text.whatsappIntro.replace("{program}", program.name),
        "",
        ...questions.map((q, i) => `• ${q.question} ${picked[i].label}`),
        "",
        text.whatsappOutro,
      ].join("\n")
    : "";

  return (
    <div data-reveal className="mx-auto mt-10 max-w-2xl rounded-3xl border border-line bg-surface p-6 sm:p-10">
      {/* Progress */}
      <div className="flex items-center justify-between gap-4 text-sm text-muted">
        <span aria-live="polite">{done ? t.done : fill(t.progress, { n: step + 1, total: questions.length })}</span>
        {step > 0 ? (
          <button
            type="button"
            onClick={() => go(answers.slice(0, done ? questions.length - 1 : step - 1))}
            className="hover:text-fg"
          >
            {t.back}
          </button>
        ) : null}
      </div>
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-line/70" aria-hidden="true">
        <div
          className="h-full rounded-full bg-accent transition-[width] duration-500"
          style={{ width: `${(step / questions.length) * 100}%` }}
        />
      </div>

      {!done ? (
        <fieldset key={step} className="mt-8 motion-safe:animate-[rise_0.5s_ease-out_both]">
          <legend className="contents">
            <h3
              ref={headingRef}
              tabIndex={-1}
              className="font-display text-2xl font-semibold uppercase focus:outline-none sm:text-3xl"
            >
              {questions[step].question}
            </h3>
          </legend>
          <div className="mt-6 grid gap-3">
            {questions[step].options.map((o, i) => (
              <button
                key={o.label}
                type="button"
                onClick={() => answer(i)}
                className="group flex items-center justify-between gap-4 rounded-2xl border border-line px-5 py-4 text-left transition hover:-translate-y-0.5 hover:border-fg"
              >
                <span className="font-medium">{o.label}</span>
                <ArrowIcon />
              </button>
            ))}
          </div>
        </fieldset>
      ) : program ? (
        <div key="result" className="mt-8 motion-safe:animate-[rise_0.5s_ease-out_both]">
          <p className="text-sm font-semibold tracking-[0.2em] text-accent uppercase">{text.resultEyebrow}</p>
          <h3
            ref={headingRef}
            tabIndex={-1}
            className="mt-2 font-display text-4xl font-bold uppercase focus:outline-none"
          >
            {program.name}
          </h3>
          <p className="mt-2 text-muted">{program.summary}</p>
          <p className="mt-4">
            <span className="font-display text-3xl font-bold">{program.price}</span>
            <span className="ml-2 text-muted">{program.period}</span>
          </p>
          <ul className="mt-6 space-y-2">
            {program.features.map((f) => (
              <li key={f} className="flex gap-3">
                <CheckIcon className="mt-0.5 text-accent" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonStyles.primary}
            >
              <ChatIcon />
              {text.askLabel}
            </a>
            <a
              href="#contact"
              onClick={() => {
                // Pre-select the suggested plan in the contact form.
                const select = document.querySelector<HTMLSelectElement>('#contact select[name="plan"]');
                if (select && [...select.options].some((o) => o.value === program.name)) select.value = program.name;
              }}
              className={buttonStyles.secondary}
            >
              {text.bookLabel}
            </a>
            <button
              type="button"
              onClick={() => go([])}
              className="px-2 py-3 text-sm text-muted hover:text-fg sm:ml-auto"
            >
              {text.restartLabel}
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
