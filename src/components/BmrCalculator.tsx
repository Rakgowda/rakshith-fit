"use client";

import {
  LIMITS,
  NumberField,
  ResultActions,
  chip,
  chipState,
  readField,
  updateCalc,
  useCalc,
  useCountUp,
} from "./calculator-kit";
import type { CalcState } from "./calc-store";
import { fill } from "@/content/i18n";
import { useUi } from "./UiProvider";

export type BmrConfig = {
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
export function computeBmr(s: CalcState, { activityLevels, goals }: BmrConfig) {
  const sex = s.sex || null;
  const weight = readField(s.weight, LIMITS.weight);
  const height = readField(s.height, LIMITS.height);
  const age = readField(s.age, LIMITS.age);
  const underAge = age.state === "ok" && age.value < ADULT_FROM;
  const ready = sex !== null && weight.state === "ok" && height.state === "ok" && age.state === "ok" && !underAge;

  const activity = activityLevels[s.activity] ?? activityLevels[1];
  const bmr = ready ? round10(mifflinStJeor(sex, weight.value, height.value, age.value)) : 0;
  const maintenance = ready ? round10(bmr * activity.factor) : 0;
  // A deficit never goes below BMR; `floored` says when that applied.
  const targets = goals.map((g) => {
    const raw = round10(maintenance * (1 + g.change));
    const floored = g.change < 0 && raw < bmr;
    return { ...g, kcal: floored ? bmr : raw, floored };
  });
  return { sex, weight, height, age, underAge, ready, activity, bmr, maintenance, targets };
}

/** The BMR calculator: inputs on the left, BMR and calorie targets on the right. */
export function BmrCalculator({ activityLevels, goals }: BmrConfig) {
  const s = useCalc();
  const activityIndex = activityLevels[s.activity] ? s.activity : 1;
  const { sex, weight, height, age, underAge, ready, activity, bmr, maintenance, targets } = computeBmr(s, {
    activityLevels,
    goals,
  });
  const bmrShown = useCountUp(bmr);
  const maintenanceShown = useCountUp(maintenance);
  const ui = useUi();
  const t = ui.bmr;

  // What's still needed, for the prompt shown before there's a result.
  const missing = [
    sex === null && t.missingSex,
    weight.state !== "ok" && t.missingWeight,
    height.state !== "ok" && t.missingHeight,
    age.state !== "ok" && t.missingAge,
  ].filter(Boolean) as string[];
  const anyInvalid = [weight, height, age].some((f) => f.state === "invalid");
  const fields = missing.length > 1 ? `${missing.slice(0, -1).join(", ")} ${t.and} ${missing.at(-1)}` : missing[0];
  const prompt = underAge ? t.underAge : anyInvalid ? ui.calc.checkRed : fill(t.enterMissing, { fields });

  return (
    <div data-reveal className="mt-10 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
      {/* Inputs */}
      <div className="rounded-3xl border border-line bg-surface p-6 sm:p-8">
        <fieldset>
          <legend className="text-sm font-medium">{t.sex}</legend>
          <div className="mt-2 flex gap-2">
            {(["male", "female"] as const).map((s) => (
              <button
                key={s}
                type="button"
                aria-pressed={sex === s}
                onClick={() => updateCalc({ sex: s })}
                className={`${chip} min-w-24 ${chipState(sex === s)}`}
              >
                {s === "male" ? t.male : t.female}
              </button>
            ))}
          </div>
          <p className="mt-2 text-sm text-muted">{t.sexHint}</p>
        </fieldset>

        <div className="mt-5 grid gap-5 sm:grid-cols-3">
          <NumberField
            label={ui.calc.weight}
            unit="kg"
            value={s.weight}
            onChange={(v) => updateCalc({ weight: v })}
            placeholder="70"
            step="0.5"
            limits={LIMITS.weight}
            hint=""
            error={weight.state === "invalid" ? fill(ui.calc.weightError, LIMITS.weight) : ""}
          />
          <NumberField
            label={ui.calc.height}
            unit="cm"
            value={s.height}
            onChange={(v) => updateCalc({ height: v })}
            placeholder="170"
            step="1"
            limits={LIMITS.height}
            hint=""
            error={height.state === "invalid" ? fill(ui.calc.heightError, LIMITS.height) : ""}
          />
          <NumberField
            label={ui.calc.age}
            unit={ui.calc.years}
            value={s.age}
            onChange={(v) => updateCalc({ age: v })}
            placeholder="30"
            step="1"
            limits={LIMITS.age}
            hint=""
            error={age.state === "invalid" ? fill(ui.calc.ageError, LIMITS.age) : ""}
          />
        </div>
        <p className="mt-2 text-sm text-muted">{t.shared}</p>

        <fieldset className="mt-6">
          <legend className="text-sm font-medium">{t.activity}</legend>
          <div className="mt-2 grid gap-2">
            {activityLevels.map((a, i) => (
              <button
                key={a.label}
                type="button"
                aria-pressed={activityIndex === i}
                onClick={() => updateCalc({ activity: i })}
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
            <p className="text-sm font-semibold tracking-[0.2em] text-accent uppercase">{t.result}</p>
            <p className="mt-2 font-display text-5xl font-bold sm:text-6xl">{kcal(bmrShown)} kcal</p>
            <p className="mt-2 text-muted">{t.atRest}</p>

            <div className="mt-6 rounded-2xl border border-line bg-surface p-5">
              <p className="text-sm text-muted">{fill(t.maintenance, { activity: activity.label.toLowerCase() })}</p>
              <p className="mt-1">
                <span className="font-display text-3xl font-bold whitespace-nowrap">{kcal(maintenanceShown)} kcal</span>
                <span className="ml-2 text-muted">{t.aDay}</span>
              </p>
            </div>

            <h3 className="mt-8 text-sm font-semibold tracking-wider text-muted uppercase">{t.targets}</h3>
            <ul className="mt-3 divide-y divide-line border-y border-line">
              {targets.map((g) => (
                <li key={g.label} className="flex items-baseline justify-between gap-4 py-2.5">
                  <span>
                    {g.label}
                    {g.change ? (
                      <span className="ml-2 text-sm text-muted">
                        {g.floored
                          ? t.keptAtBmr
                          : `${g.change > 0 ? "+" : "−"}${Math.abs(Math.round(g.change * 100))}%`}
                      </span>
                    ) : null}
                  </span>
                  <span className="shrink-0 font-semibold whitespace-nowrap tabular-nums">{kcal(g.kcal)} kcal</span>
                </li>
              ))}
            </ul>
            <ResultActions
              tool={t.tool}
              hash="bmr"
              lines={[
                fill(t.messageStats, {
                  sex: sex === "male" ? t.male : t.female,
                  weight: weight.value,
                  height: height.value,
                  age: age.value,
                  activity: activity.label.toLowerCase(),
                }),
                fill(t.messageBmr, { kcal: kcal(bmr) }),
                fill(t.messageMaintenance, { kcal: kcal(maintenance) }),
                ...targets
                  .filter((g) => g.change)
                  .map((g) => fill(t.messageTarget, { goal: g.label, kcal: kcal(g.kcal) })),
              ]}
            />
          </>
        ) : (
          <div className="flex h-full min-h-48 flex-col justify-center">
            <p className="text-sm font-semibold tracking-[0.2em] text-accent uppercase">{t.result}</p>
            <p className="mt-2 font-display text-5xl font-bold text-muted/50 sm:text-6xl">— kcal</p>
            <p className="mt-2 text-muted">{prompt}</p>
          </div>
        )}
      </div>
    </div>
  );
}
