"use client";

import { useId } from "react";
import { fill } from "@/content/i18n";
import { Rich } from "./ui";
import { useUi } from "./UiProvider";
import {
  LIMITS,
  NumberField,
  chip,
  chipState,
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
  const ui = useUi();
  const t = ui.water;
  const range = low === high ? litres(low) : `${litres(low)}–${litres(high)}`;

  return (
    <div data-reveal className="mt-10 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
      {/* Inputs */}
      <div className="rounded-3xl border border-line bg-surface p-6 sm:p-8">
        <NumberField
          label={ui.calc.yourWeight}
          unit="kg"
          value={s.weight}
          onChange={(v) => updateCalc({ weight: v })}
          placeholder="70"
          step="0.5"
          limits={LIMITS.weight}
          hint={t.sharedHint}
          error={weight.state === "invalid" ? fill(ui.calc.weightError, LIMITS.weight) : ""}
        />

        <fieldset className="mt-6">
          <legend className="text-sm font-medium">{t.exercise}</legend>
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
          <legend className="text-sm font-medium">{t.weather}</legend>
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
            <p className="text-sm font-semibold tracking-[0.2em] text-accent uppercase">{t.result}</p>
            <p className="mt-2 font-display text-5xl font-bold sm:text-6xl">
              {low === high ? litres(lowShown) : `${litres(lowShown)}–${litres(highShown)}`} L
            </p>
            <p className="mt-2 text-muted">
              <Rich text={fill(t.glasses, { n: glassesShown, ml: glassMl })} />
            </p>

            <div className="mt-6 flex flex-wrap gap-1.5" role="img" aria-label={fill(t.glassesLabel, { n: glasses })}>
              {Array.from({ length: Math.min(glasses, 24) }, (_, i) => (
                <Glass key={i} delayMs={i * 60} />
              ))}
            </div>

            <h3 className="mt-8 text-sm font-semibold tracking-wider text-muted uppercase">{t.addsUp}</h3>
            <ul className="mt-3 divide-y divide-line border-y border-line">
              <li className="flex items-baseline justify-between gap-4 py-2.5">
                <span>
                  {t.bodyWeight} <span className="text-sm text-muted">{fill(t.perKg, mlPerKg)}</span>
                </span>
                <span className="shrink-0 font-semibold whitespace-nowrap tabular-nums">
                  {litresExact(baseLow)}–{litresExact(baseHigh)} L
                </span>
              </li>
              <li className="flex items-baseline justify-between gap-4 py-2.5">
                <span>
                  {t.exerciseRow}{" "}
                  <span className="text-sm text-muted">{exercise.options[exerciseIndex].label.toLowerCase()}</span>
                </span>
                <span className="shrink-0 font-semibold whitespace-nowrap tabular-nums">
                  {exerciseMl ? `+${litresExact(exerciseMl)} L` : "—"}
                </span>
              </li>
              <li className="flex items-baseline justify-between gap-4 py-2.5">
                <span>
                  {t.weatherRow} <span className="text-sm text-muted">{climate[climateIndex].label.toLowerCase()}</span>
                </span>
                <span className="shrink-0 font-semibold whitespace-nowrap tabular-nums">
                  {climateMl ? `+${litresExact(climateMl)} L` : "—"}
                </span>
              </li>
            </ul>
            <p className="mt-3 text-sm text-muted">{t.spread}</p>
            <ResultActions
              tool={t.tool}
              hash="water"
              lines={[
                fill(t.messageStats, {
                  weight: weight.value,
                  exercise: exercise.options[exerciseIndex].label.toLowerCase(),
                  weather: climate[climateIndex].label.toLowerCase(),
                }),
                fill(t.messageWater, { range, n: glasses }),
              ]}
            />
          </>
        ) : (
          <div className="flex h-full min-h-48 flex-col justify-center">
            <p className="text-sm font-semibold tracking-[0.2em] text-accent uppercase">{t.result}</p>
            <p className="mt-2 font-display text-5xl font-bold text-muted/50 sm:text-6xl">— L</p>
            <p className="mt-2 text-muted">{weight.state === "invalid" ? t.checkWeight : t.enterWeight}</p>
          </div>
        )}
      </div>
    </div>
  );
}
