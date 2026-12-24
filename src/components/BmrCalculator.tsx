"use client";

import { useState } from "react";
import {
  LIMITS,
  NumberField,
  chip,
  chipState,
  rangeError,
  readField,
  useBodyStats,
  useCountUp,
} from "./calculator-kit";

type Props = {
  activityLevels: { label: string; description: string; factor: number }[];
  goals: { label: string; change: number }[];
};

type Sex = "male" | "female";

const ADULT_FROM = 18;
const kcal = (n: number) => n.toLocaleString("en-IN");
const round10 = (n: number) => Math.round(n / 10) * 10;

/** Mifflin-St Jeor: the energy the body uses at complete rest, in kcal a day. */
export function mifflinStJeor(sex: Sex, kg: number, cm: number, years: number) {
  return 10 * kg + 6.25 * cm - 5 * years + (sex === "male" ? 5 : -161);
}

/** BMR, maintenance calories for an activity level, and goal targets. */
export function BmrCalculator({ activityLevels, goals }: Props) {
  const { weight: weightRaw, height: heightRaw, age: ageRaw, setWeight, setHeight, setAge } = useBodyStats();
  const [sex, setSex] = useState<Sex | null>(null);
  const [activityIndex, setActivityIndex] = useState(1);

  const weight = readField(weightRaw, LIMITS.weight);
  const height = readField(heightRaw, LIMITS.height);
  const age = readField(ageRaw, LIMITS.age);
  const underAge = age.state === "ok" && age.value < ADULT_FROM;
  const ready = sex !== null && weight.state === "ok" && height.state === "ok" && age.state === "ok" && !underAge;

  const activity = activityLevels[activityIndex];
  const bmr = ready ? round10(mifflinStJeor(sex, weight.value, height.value, age.value)) : 0;
  const maintenance = ready ? round10(bmr * activity.factor) : 0;
  const bmrShown = useCountUp(bmr);
  const maintenanceShown = useCountUp(maintenance);

  // What's still needed, for the prompt shown before there's a result.
  const missing = [
    sex === null && "your sex",
    weight.state !== "ok" && "weight",
    height.state !== "ok" && "height",
    age.state !== "ok" && "age",
  ].filter(Boolean) as string[];
  const anyInvalid = [weight, height, age].some((f) => f.state === "invalid");
  const prompt = underAge
    ? "The BMR formula is for adults, so it isn't accurate for teenagers. Ask a doctor or sports dietitian instead."
    : anyInvalid
      ? "Check the fields marked in red."
      : `Enter ${missing.length > 1 ? `${missing.slice(0, -1).join(", ")} and ${missing.at(-1)}` : missing[0]} to see your BMR.`;

  return (
    <div data-reveal className="mt-10 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
      {/* Inputs */}
      <div className="rounded-3xl border border-line bg-surface p-6 sm:p-8">
        <fieldset>
          <legend className="text-sm font-medium">Sex</legend>
          <div className="mt-2 flex gap-2">
            {(["male", "female"] as const).map((s) => (
              <button
                key={s}
                type="button"
                aria-pressed={sex === s}
                onClick={() => setSex(s)}
                className={`${chip} min-w-24 capitalize ${chipState(sex === s)}`}
              >
                {s}
              </button>
            ))}
          </div>
          <p className="mt-2 text-sm text-muted">The formula is slightly different for men and women.</p>
        </fieldset>

        <div className="mt-5 grid gap-5 sm:grid-cols-3">
          <NumberField
            label="Weight"
            unit="kg"
            value={weightRaw}
            onChange={setWeight}
            placeholder="70"
            step="0.5"
            limits={LIMITS.weight}
            hint=""
            error={weight.state === "invalid" ? rangeError("a weight", "kg", LIMITS.weight) : ""}
          />
          <NumberField
            label="Height"
            unit="cm"
            value={heightRaw}
            onChange={setHeight}
            placeholder="170"
            step="1"
            limits={LIMITS.height}
            hint=""
            error={height.state === "invalid" ? rangeError("a height", "cm", LIMITS.height) : ""}
          />
          <NumberField
            label="Age"
            unit="yrs"
            value={ageRaw}
            onChange={setAge}
            placeholder="30"
            step="1"
            limits={LIMITS.age}
            hint=""
            error={age.state === "invalid" ? rangeError("an age", "years", LIMITS.age) : ""}
          />
        </div>
        <p className="mt-2 text-sm text-muted">Shared with the protein calculator above.</p>

        <fieldset className="mt-6">
          <legend className="text-sm font-medium">Activity level</legend>
          <div className="mt-2 grid gap-2">
            {activityLevels.map((a, i) => (
              <button
                key={a.label}
                type="button"
                aria-pressed={activityIndex === i}
                onClick={() => setActivityIndex(i)}
                className={`flex flex-col gap-0.5 rounded-xl border px-4 py-2.5 text-left text-sm transition sm:flex-row sm:items-baseline sm:justify-between sm:gap-3 ${
                  activityIndex === i ? "border-fg bg-fg text-canvas" : "border-line hover:border-fg"
                }`}
              >
                <span className="font-semibold">{a.label}</span>
                <span className={activityIndex === i ? "text-canvas/75" : "text-muted"}>{a.description}</span>
              </button>
            ))}
          </div>
        </fieldset>
      </div>

      {/* Result */}
      <div className="rounded-3xl border border-accent/25 bg-accent/[0.05] p-6 sm:p-8" aria-live="polite">
        {ready ? (
          <>
            <p className="text-sm font-semibold tracking-[0.2em] text-accent uppercase">Your BMR</p>
            <p className="mt-2 font-display text-5xl font-bold sm:text-6xl">{kcal(bmrShown)} kcal</p>
            <p className="mt-2 text-muted">a day at complete rest, before any movement or exercise.</p>

            <div className="mt-6 rounded-2xl border border-line bg-surface p-5">
              <p className="text-sm text-muted">Calories to keep your weight steady ({activity.label.toLowerCase()})</p>
              <p className="mt-1">
                <span className="font-display text-3xl font-bold whitespace-nowrap">{kcal(maintenanceShown)} kcal</span>
                <span className="ml-2 text-muted">a day</span>
              </p>
            </div>

            <h3 className="mt-8 text-sm font-semibold tracking-wider text-muted uppercase">Daily calorie targets</h3>
            <ul className="mt-3 divide-y divide-line border-y border-line">
              {goals.map((g) => {
                // A deficit never goes below BMR; the row says so when that applies.
                const raw = round10(maintenance * (1 + g.change));
                const floored = g.change < 0 && raw < bmr;
                return (
                  <li key={g.label} className="flex items-baseline justify-between gap-4 py-2.5">
                    <span>
                      {g.label}
                      {g.change ? (
                        <span className="ml-2 text-sm text-muted">
                          {floored
                            ? "kept at your BMR"
                            : `${g.change > 0 ? "+" : "−"}${Math.abs(Math.round(g.change * 100))}%`}
                        </span>
                      ) : null}
                    </span>
                    <span className="shrink-0 font-semibold whitespace-nowrap tabular-nums">{kcal(floored ? bmr : raw)} kcal</span>
                  </li>
                );
              })}
            </ul>
          </>
        ) : (
          <div className="flex h-full min-h-48 flex-col justify-center">
            <p className="text-sm font-semibold tracking-[0.2em] text-accent uppercase">Your BMR</p>
            <p className="mt-2 font-display text-5xl font-bold text-muted/50 sm:text-6xl">— kcal</p>
            <p className="mt-2 text-muted">{prompt}</p>
          </div>
        )}
      </div>
    </div>
  );
}
