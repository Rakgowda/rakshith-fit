"use client";

import { useId } from "react";
import {
  LIMITS,
  NumberField,
  chip,
  chipState,
  rangeError,
  readField,
  ResultActions,
  updateCalc,
  useCalc,
  useCountUp,
} from "./calculator-kit";

type Props = {
  mlPerKg: { min: number; max: number };
  exercise: { mlPer30Min: number; options: { label: string; minutes: number }[] };
  climate: { label: string; extraMl: number }[];
  glassMl: number;
};

const round100 = (n: number) => Math.round(n / 100) * 100;
const litres = (ml: number) => (ml / 1000).toFixed(1);
// Up to two decimals, without trailing zeros: 350 → "0.35", 500 → "0.5".
const litresExact = (ml: number) => String(Math.round(ml / 10) / 100);

/** A glass of water. It fills up when it first appears (unless motion is reduced). */
function Glass({ delayMs }: { delayMs: number }) {
  const clipId = useId();
  const shape = "M4.5 4h15l-1.8 24.2a2 2 0 0 1-2 1.8H8.3a2 2 0 0 1-2-1.8Z";
  return (
    <svg viewBox="0 0 24 32" aria-hidden="true" className="h-8 w-6">
      <defs>
        <clipPath id={clipId}>
          <path d={shape} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <rect
          x="0"
          y="8"
          width="24"
          height="24"
          className="glass-water fill-accent/70"
          style={{ animationDelay: `${delayMs}ms` }}
        />
      </g>
      <path d={shape} fill="none" stroke="currentColor" strokeWidth="1.5" className="text-muted/60" />
    </svg>
  );
}

/** Daily water from body weight, exercise and climate, in litres and glasses. */
export function WaterCalculator({ mlPerKg, exercise, climate, glassMl }: Props) {
  const s = useCalc();
  const exerciseIndex = exercise.options[s.exercise] ? s.exercise : 1;
  const climateIndex = climate[s.weather] ? s.weather : 1;

  const weight = readField(s.weight, LIMITS.weight);
  const ready = weight.state === "ok";

  const exerciseMl = (exercise.options[exerciseIndex].minutes / 30) * exercise.mlPer30Min;
  const climateMl = climate[climateIndex].extraMl;
  const baseLow = ready ? weight.value * mlPerKg.min : 0;
  const baseHigh = ready ? weight.value * mlPerKg.max : 0;
  const low = ready ? round100(baseLow + exerciseMl + climateMl) : 0;
  const high = ready ? round100(baseHigh + exerciseMl + climateMl) : 0;
  const glasses = ready ? Math.round((low + high) / 2 / glassMl) : 0;

  const lowShown = useCountUp(low);
  const highShown = useCountUp(high);
  const glassesShown = useCountUp(glasses);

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
          hint="Shared with the calculators above."
          error={weight.state === "invalid" ? rangeError("a weight", "kg", LIMITS.weight) : ""}
        />

        <fieldset className="mt-6">
          <legend className="text-sm font-medium">Exercise on a typical day</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {exercise.options.map((o, i) => (
              <button
                key={o.label}
                type="button"
                aria-pressed={exerciseIndex === i}
                onClick={() => updateCalc({ exercise: i })}
                className={`${chip} ${chipState(exerciseIndex === i)}`}
              >
                {o.label}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="mt-6">
          <legend className="text-sm font-medium">Weather</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {climate.map((c, i) => (
              <button
                key={c.label}
                type="button"
                aria-pressed={climateIndex === i}
                onClick={() => updateCalc({ weather: i })}
                className={`${chip} ${chipState(climateIndex === i)}`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </fieldset>
      </div>

      {/* Result */}
      <div className="rounded-3xl border border-accent/25 bg-accent/[0.05] p-6 sm:p-8" aria-live="polite">
        {ready ? (
          <>
            <p className="text-sm font-semibold tracking-[0.2em] text-accent uppercase">Your daily water</p>
            <p className="mt-2 font-display text-5xl font-bold sm:text-6xl">
              {low === high ? litres(lowShown) : `${litres(lowShown)}–${litres(highShown)}`} L
            </p>
            <p className="mt-2 text-muted">
              That&apos;s about <span className="font-semibold text-fg">{glassesShown} glasses</span> of {glassMl} ml a
              day.
            </p>

            <div className="mt-6 flex flex-wrap gap-1.5" role="img" aria-label={`${glasses} glasses`}>
              {Array.from({ length: Math.min(glasses, 24) }, (_, i) => (
                <Glass key={i} delayMs={i * 60} />
              ))}
            </div>

            <h3 className="mt-8 text-sm font-semibold tracking-wider text-muted uppercase">How it adds up</h3>
            <ul className="mt-3 divide-y divide-line border-y border-line">
              <li className="flex items-baseline justify-between gap-4 py-2.5">
                <span>
                  Body weight{" "}
                  <span className="text-sm text-muted">
                    {mlPerKg.min}–{mlPerKg.max} ml per kg
                  </span>
                </span>
                <span className="shrink-0 font-semibold whitespace-nowrap tabular-nums">
                  {litresExact(baseLow)}–{litresExact(baseHigh)} L
                </span>
              </li>
              <li className="flex items-baseline justify-between gap-4 py-2.5">
                <span>
                  Exercise{" "}
                  <span className="text-sm text-muted">{exercise.options[exerciseIndex].label.toLowerCase()}</span>
                </span>
                <span className="shrink-0 font-semibold whitespace-nowrap tabular-nums">
                  {exerciseMl ? `+${litresExact(exerciseMl)} L` : "—"}
                </span>
              </li>
              <li className="flex items-baseline justify-between gap-4 py-2.5">
                <span>
                  Weather <span className="text-sm text-muted">{climate[climateIndex].label.toLowerCase()}</span>
                </span>
                <span className="shrink-0 font-semibold whitespace-nowrap tabular-nums">
                  {climateMl ? `+${litresExact(climateMl)} L` : "—"}
                </span>
              </li>
            </ul>
            <p className="mt-3 text-sm text-muted">
              Drink more during and after exercise, and spread the rest through the day.
            </p>
            <ResultActions
              tool="water calculator"
              hash="water"
              lines={[
                `${weight.value} kg, exercise ${exercise.options[exerciseIndex].label.toLowerCase()}, ${climate[climateIndex].label.toLowerCase()} weather`,
                `Water: ${low === high ? litres(low) : `${litres(low)}–${litres(high)}`} L a day, about ${glasses} glasses`,
              ]}
            />
          </>
        ) : (
          <div className="flex h-full min-h-48 flex-col justify-center">
            <p className="text-sm font-semibold tracking-[0.2em] text-accent uppercase">Your daily water</p>
            <p className="mt-2 font-display text-5xl font-bold text-muted/50 sm:text-6xl">— L</p>
            <p className="mt-2 text-muted">
              {weight.state === "invalid"
                ? "Check the weight marked in red."
                : "Enter your weight to see how much water to drink."}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
