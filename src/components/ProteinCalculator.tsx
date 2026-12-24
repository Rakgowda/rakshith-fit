"use client";

import {
  LIMITS,
  NumberField,
  ResultActions,
  chip,
  chipState,
  rangeError,
  readField,
  updateCalc,
  useCalc,
  useCountUp,
} from "./calculator-kit";
import type { CalcState } from "./calc-store";
import type { Food, ProteinGoal } from "@/content/site";

export type ProteinExample = Food & {
  piece?: { singular: string; plural: string; grams: number };
};

export type ProteinConfig = {
  goals: ProteinGoal[];
  height: { adjustAboveBmi: number; referenceBmi: number; hint: string };
  age: {
    adultFrom: number;
    olderFrom: number;
    olderMin: number;
    olderMax: number;
    hint: string;
    underAgeMessage: string;
  };
};
type Props = ProteinConfig & { examples: ProteinExample[] };

const MEAL_OPTIONS = [3, 4, 5];

const roundTo = (n: number, step: number) => Math.round(n / step) * step;

/**
 * Daily protein target from body weight and goal, split into meals.
 * Height (optional) caps the weight used for people with a lot of body fat;
 * age (optional) raises the minimum for older adults and turns away under-18s.
 */
export function computeProtein(s: CalcState, { goals, height, age }: ProteinConfig) {
  const weight = readField(s.weight, LIMITS.weight);
  const heightCm = readField(s.height, LIMITS.height);
  const years = readField(s.age, LIMITS.age);

  const underAge = years.state === "ok" && years.value < age.adultFrom;
  const older = years.state === "ok" && years.value >= age.olderFrom;
  const ready = weight.state === "ok" && heightCm.state !== "invalid" && years.state !== "invalid" && !underAge;

  // Weight the target is based on: the weight at the reference BMI when
  // height is given and BMI is above the cut-off, otherwise actual weight.
  const metres = heightCm.value / 100;
  const bmi = heightCm.state === "ok" && weight.state === "ok" ? weight.value / (metres * metres) : 0;
  const adjusted = bmi > height.adjustAboveBmi;
  const basisKg = adjusted ? Math.round(height.referenceBmi * metres * metres) : weight.value;

  const goal = goals[s.proteinGoal] ?? goals[0];
  const perKgMin = older ? Math.max(goal.min, age.olderMin) : goal.min;
  const perKgMax = older ? Math.max(goal.max, age.olderMax) : goal.max;
  const raisedForAge = older && (perKgMin !== goal.min || perKgMax !== goal.max);

  const low = ready ? Math.round(basisKg * perKgMin) : 0;
  const high = ready ? Math.round(basisKg * perKgMax) : 0;
  const perMeal = ready ? Math.max(5, roundTo((low + high) / 2 / s.meals, 5)) : 0;
  return {
    weight,
    heightCm,
    years,
    underAge,
    ready,
    adjusted,
    basisKg,
    goal,
    perKgMin,
    perKgMax,
    raisedForAge,
    low,
    high,
    perMeal,
  };
}

/** The protein calculator: inputs on the left, target and example foods on the right. */
export function ProteinCalculator({ goals, examples, height, age }: Props) {
  const s = useCalc();
  const goalIndex = goals[s.proteinGoal] ? s.proteinGoal : 0;
  const meals = s.meals;
  const {
    weight,
    heightCm,
    years,
    underAge,
    ready,
    adjusted,
    basisKg,
    goal,
    perKgMin,
    perKgMax,
    raisedForAge,
    low,
    high,
    perMeal,
  } = computeProtein(s, { goals, height, age });
  const lowShown = useCountUp(low);
  const highShown = useCountUp(high);

  return (
    <div data-reveal className="mt-10 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
      {/* Inputs */}
      <div className="rounded-3xl border border-line bg-surface p-6 sm:p-8">
        <NumberField
          label="Your weight"
          unit="kg"
          value={s.weight}
          onChange={(v) => updateCalc({ weight: v })}
          placeholder="70"
          step="0.5"
          limits={LIMITS.weight}
          hint=""
          error={weight.state === "invalid" ? rangeError("a weight", "kg", LIMITS.weight) : ""}
        />

        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <NumberField
            label="Height"
            unit="cm"
            value={s.height}
            onChange={(v) => updateCalc({ height: v })}
            placeholder="170"
            step="1"
            limits={LIMITS.height}
            hint={height.hint}
            error={heightCm.state === "invalid" ? rangeError("a height", "cm", LIMITS.height) : ""}
          />
          <NumberField
            label="Age"
            unit="years"
            value={s.age}
            onChange={(v) => updateCalc({ age: v })}
            placeholder="30"
            step="1"
            limits={LIMITS.age}
            hint={age.hint}
            error={years.state === "invalid" ? rangeError("an age", "years", LIMITS.age) : ""}
          />
        </div>

        <fieldset className="mt-6">
          <legend className="text-sm font-medium">Your goal</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {goals.map((g, i) => (
              <button
                key={g.label}
                type="button"
                aria-pressed={goalIndex === i}
                onClick={() => updateCalc({ proteinGoal: i })}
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
                onClick={() => updateCalc({ meals: n })}
                className={`${chip} min-w-12 ${chipState(meals === n)}`}
              >
                {n}
              </button>
            ))}
          </div>
        </fieldset>
      </div>

      {/* Result */}
      <div className="rounded-3xl border border-accent/25 bg-accent/[0.05] p-6 sm:p-8" aria-live="polite">
        {ready ? (
          <>
            <p className="text-sm font-semibold tracking-[0.2em] text-accent uppercase">Your daily target</p>
            <p className="mt-2 font-display text-5xl font-bold sm:text-6xl">
              {low === high ? lowShown : `${lowShown}–${highShown}`} g
            </p>
            <p className="mt-2 text-muted">
              protein a day ({perKgMin}–{perKgMax} g per kg{raisedForAge ? `, raised for age ${age.olderFrom}+` : ""}).
              That&apos;s about <span className="font-semibold text-fg">{perMeal} g per meal</span> over {meals} meals.
            </p>
            {adjusted ? (
              <p className="mt-3 rounded-xl border border-line bg-canvas px-4 py-3 text-sm text-muted">
                Based on <span className="font-semibold text-fg">{basisKg} kg</span>, a healthy weight for your height,
                not your current {weight.value} kg. Protein needs follow muscle, not body fat.
              </p>
            ) : null}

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
                  <li
                    key={`${f.name}|${f.state}`}
                    className="flex items-center justify-between gap-4 py-2.5 sm:items-baseline"
                  >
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
            <ResultActions
              tool="protein calculator"
              hash="protein"
              lines={[
                [
                  `Weight ${weight.value} kg`,
                  heightCm.state === "ok" && `height ${heightCm.value} cm`,
                  years.state === "ok" && `age ${years.value}`,
                ]
                  .filter(Boolean)
                  .join(", "),
                `Goal: ${goal.label}`,
                `Protein target: ${low === high ? low : `${low}–${high}`} g a day, about ${perMeal} g per meal over ${meals} meals`,
              ]}
            />
          </>
        ) : (
          <div className="flex h-full min-h-48 flex-col justify-center">
            <p className="text-sm font-semibold tracking-[0.2em] text-accent uppercase">Your daily target</p>
            <p className="mt-2 font-display text-5xl font-bold text-muted/50 sm:text-6xl">— g</p>
            <p className="mt-2 text-muted">
              {underAge
                ? age.underAgeMessage
                : weight.state === "ok"
                  ? "Check the fields marked in red."
                  : "Enter your weight to see your protein target."}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
