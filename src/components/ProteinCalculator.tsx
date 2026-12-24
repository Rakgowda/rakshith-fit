"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { Food, ProteinGoal } from "@/content/site";

export type ProteinExample = Food & {
  piece?: { singular: string; plural: string; grams: number };
};

type Props = {
  goals: ProteinGoal[];
  examples: ProteinExample[];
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

const LIMITS = {
  weight: { min: 30, max: 250 },
  height: { min: 120, max: 230 },
  age: { min: 10, max: 110 },
};
const MEAL_OPTIONS = [3, 4, 5];

const roundTo = (n: number, step: number) => Math.round(n / step) * step;

/**
 * Counts smoothly from the last value shown to `target` when it changes,
 * or jumps straight there for people who prefer reduced motion.
 */
function useCountUp(target: number, duration = 450) {
  const [shown, setShown] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    const start = from.current;
    if (start === target) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      from.current = target;
      setShown(target);
      return;
    }
    let frame = 0;
    const t0 = performance.now();
    const step = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      const value = Math.round(start + (target - start) * eased);
      from.current = value;
      setShown(value);
      if (p < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [target, duration]);
  return shown;
}

/** Reads a number field: empty, a valid number in range, or out of range. */
function readField(raw: string, { min, max }: { min: number; max: number }) {
  if (raw.trim() === "") return { state: "empty" as const, value: 0 };
  const value = Number(raw.replace(",", "."));
  if (!Number.isFinite(value) || value < min || value > max) return { state: "invalid" as const, value: 0 };
  return { state: "ok" as const, value };
}

function NumberField({
  label,
  unit,
  value,
  onChange,
  placeholder,
  hint,
  error,
  limits,
  step,
}: {
  label: string;
  unit: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  hint: string;
  error: string;
  limits: { min: number; max: number };
  step: string;
}) {
  const id = useId();
  const hintId = useId();
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium">
        {label}
      </label>
      <div className="relative mt-2">
        <input
          id={id}
          type="number"
          inputMode="decimal"
          min={limits.min}
          max={limits.max}
          step={step}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          aria-describedby={error || hint ? hintId : undefined}
          aria-invalid={error ? true : undefined}
          className={`block h-12 w-full rounded-xl border bg-canvas px-4 pr-16 text-base text-fg placeholder:text-muted/60 focus:outline-none ${
            error ? "border-red-600 focus:border-red-600" : "border-line focus:border-fg"
          }`}
        />
        <span className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-muted">{unit}</span>
      </div>
      {error || hint ? (
        <p id={hintId} className={`mt-2 text-sm ${error ? "text-red-600" : "text-muted"}`}>
          {error || hint}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Daily protein target from body weight and goal, split into meals.
 * Height (optional) caps the weight used for people with a lot of body fat;
 * age (optional) raises the minimum for older adults and turns away under-18s.
 */
export function ProteinCalculator({ goals, examples, height, age }: Props) {
  const [weightRaw, setWeightRaw] = useState("");
  const [heightRaw, setHeightRaw] = useState("");
  const [ageRaw, setAgeRaw] = useState("");
  const [goalIndex, setGoalIndex] = useState(0);
  const [meals, setMeals] = useState(4);

  const weight = readField(weightRaw, LIMITS.weight);
  const heightCm = readField(heightRaw, LIMITS.height);
  const years = readField(ageRaw, LIMITS.age);

  const underAge = years.state === "ok" && years.value < age.adultFrom;
  const older = years.state === "ok" && years.value >= age.olderFrom;
  const ready = weight.state === "ok" && heightCm.state !== "invalid" && years.state !== "invalid" && !underAge;

  // Weight the target is based on: the weight at the reference BMI when
  // height is given and BMI is above the cut-off, otherwise actual weight.
  const metres = heightCm.value / 100;
  const bmi = heightCm.state === "ok" && weight.state === "ok" ? weight.value / (metres * metres) : 0;
  const adjusted = bmi > height.adjustAboveBmi;
  const basisKg = adjusted ? Math.round(height.referenceBmi * metres * metres) : weight.value;

  const goal = goals[goalIndex];
  const perKgMin = older ? Math.max(goal.min, age.olderMin) : goal.min;
  const perKgMax = older ? Math.max(goal.max, age.olderMax) : goal.max;
  const raisedForAge = older && (perKgMin !== goal.min || perKgMax !== goal.max);

  const low = ready ? Math.round(basisKg * perKgMin) : 0;
  const high = ready ? Math.round(basisKg * perKgMax) : 0;
  const perMeal = ready ? Math.max(5, roundTo((low + high) / 2 / meals, 5)) : 0;
  const lowShown = useCountUp(low);
  const highShown = useCountUp(high);

  const chip = "rounded-full border px-4 py-2 text-sm transition";
  const chipState = (on: boolean) =>
    on ? "border-fg bg-fg font-semibold text-canvas" : "border-line text-muted hover:border-fg hover:text-fg";
  const rangeError = (name: string, unit: string, { min, max }: { min: number; max: number }) =>
    `Enter ${name} between ${min} and ${max} ${unit}.`;

  return (
    <div data-reveal className="mt-10 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
      {/* Inputs */}
      <div className="rounded-3xl border border-line bg-surface p-6 sm:p-8">
        <NumberField
          label="Your weight"
          unit="kg"
          value={weightRaw}
          onChange={setWeightRaw}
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
            value={heightRaw}
            onChange={setHeightRaw}
            placeholder="170"
            step="1"
            limits={LIMITS.height}
            hint={height.hint}
            error={heightCm.state === "invalid" ? rangeError("a height", "cm", LIMITS.height) : ""}
          />
          <NumberField
            label="Age"
            unit="years"
            value={ageRaw}
            onChange={setAgeRaw}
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
