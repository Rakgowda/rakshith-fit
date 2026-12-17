"use client";

import { useId, useState } from "react";
import type { Food, ProteinGoal } from "@/content/site";

export type ProteinExample = Food & {
  piece?: { singular: string; plural: string; grams: number };
};

type Props = {
  goals: ProteinGoal[];
  examples: ProteinExample[];
  weightHint: string;
};

const MIN_KG = 30;
const MAX_KG = 250;
const MEAL_OPTIONS = [3, 4, 5];

const roundTo = (n: number, step: number) => Math.round(n / step) * step;

/** Daily protein target from body weight and goal, split into meals. */
export function ProteinCalculator({ goals, examples, weightHint }: Props) {
  const [weight, setWeight] = useState("");
  const [goalIndex, setGoalIndex] = useState(0);
  const [meals, setMeals] = useState(4);
  const weightId = useId();
  const hintId = useId();

  const kg = Number(weight.replace(",", "."));
  const hasWeight = weight.trim() !== "" && Number.isFinite(kg);
  const valid = hasWeight && kg >= MIN_KG && kg <= MAX_KG;
  const goal = goals[goalIndex];

  const low = valid ? Math.round(kg * goal.min) : 0;
  const high = valid ? Math.round(kg * goal.max) : 0;
  const perMeal = valid ? Math.max(5, roundTo((low + high) / 2 / meals, 5)) : 0;

  const chip = "rounded-full border px-4 py-2 text-sm transition";
  const chipState = (on: boolean) =>
    on ? "border-accent bg-accent font-semibold text-ink" : "border-line text-muted hover:border-accent hover:text-white";

  return (
    <div className="mt-10 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
      {/* Inputs */}
      <div className="rounded-3xl border border-line bg-panel p-6 sm:p-8">
        <label htmlFor={weightId} className="block text-sm font-medium">
          Your weight
        </label>
        <div className="relative mt-2">
          <input
            id={weightId}
            type="number"
            inputMode="decimal"
            min={MIN_KG}
            max={MAX_KG}
            step="0.5"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            placeholder="70"
            aria-describedby={hintId}
            aria-invalid={hasWeight && !valid ? true : undefined}
            className={`block h-12 w-full rounded-xl border bg-ink px-4 pr-12 text-base text-white placeholder:text-muted/60 focus:outline-none ${
              hasWeight && !valid ? "border-red-400 focus:border-red-400" : "border-line focus:border-accent"
            }`}
          />
          <span className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-muted">kg</span>
        </div>
        <p id={hintId} className={`mt-2 text-sm ${hasWeight && !valid ? "text-red-400" : "text-muted"}`}>
          {hasWeight && !valid ? `Enter a weight between ${MIN_KG} and ${MAX_KG} kg.` : weightHint}
        </p>

        <fieldset className="mt-6">
          <legend className="text-sm font-medium">Your goal</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {goals.map((g, i) => (
              <button
                key={g.label}
                type="button"
                aria-pressed={goalIndex === i}
                onClick={() => setGoalIndex(i)}
                className={`${chip} ${chipState(goalIndex === i)}`}
              >
                {g.label}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="mt-6">
          <legend className="text-sm font-medium">Meals a day</legend>
          <div className="mt-2 flex gap-2">
            {MEAL_OPTIONS.map((n) => (
              <button
                key={n}
                type="button"
                aria-pressed={meals === n}
                onClick={() => setMeals(n)}
                className={`${chip} min-w-12 ${chipState(meals === n)}`}
              >
                {n}
              </button>
            ))}
          </div>
        </fieldset>
      </div>

      {/* Result */}
      <div className="rounded-3xl border border-accent/60 bg-accent/[0.06] p-6 sm:p-8" aria-live="polite">
        {valid ? (
          <>
            <p className="text-sm font-semibold tracking-[0.2em] text-accent uppercase">Your daily target</p>
            <p className="mt-2 font-display text-5xl font-bold sm:text-6xl">
              {low === high ? low : `${low}–${high}`} g
            </p>
            <p className="mt-2 text-muted">
              protein a day ({goal.min}–{goal.max} g per kg). That&apos;s about{" "}
              <span className="font-semibold text-white">{perMeal} g per meal</span> over {meals} meals.
            </p>

            <h3 className="mt-8 text-sm font-semibold tracking-wider text-muted uppercase">
              One meal&apos;s worth ({perMeal} g protein) is about
            </h3>
            <ul className="mt-3 divide-y divide-line border-y border-line">
              {examples.map((f) => {
                const exact = (perMeal / f.protein) * 100;
                const pieces = f.piece ? Math.max(1, Math.round(exact / f.piece.grams)) : 0;
                const grams = f.piece ? pieces * f.piece.grams : Math.max(5, roundTo(exact, 5));
                const kcal = roundTo((grams * f.kcal) / 100, 5);
                return (
                  <li key={`${f.name}|${f.state}`} className="flex items-center justify-between gap-4 py-2.5 sm:items-baseline">
                    <span>
                      {f.name}{" "}
                      <span className="block text-sm text-muted sm:inline">{f.state.replace(/\s*\(.*\)$/, "")}</span>
                    </span>
                    <span className="shrink-0 text-right tabular-nums">
                      <span className="font-semibold">
                        {f.piece ? `${pieces} ${pieces === 1 ? f.piece.singular : f.piece.plural}` : `${grams} g`}
                      </span>
                      <span className="block text-sm text-muted sm:ml-2 sm:inline">{kcal} kcal</span>
                    </span>
                  </li>
                );
              })}
            </ul>
            <p className="mt-3 text-sm text-muted">Mix and match: half a portion of two foods works just as well.</p>
          </>
        ) : (
          <div className="flex h-full min-h-48 flex-col justify-center">
            <p className="text-sm font-semibold tracking-[0.2em] text-accent uppercase">Your daily target</p>
            <p className="mt-2 font-display text-5xl font-bold text-muted/50 sm:text-6xl">— g</p>
            <p className="mt-2 text-muted">Enter your weight to see your protein target.</p>
          </div>
        )}
      </div>
    </div>
  );
}
