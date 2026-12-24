"use client";

import { useId, useState } from "react";
import { foods } from "@/content/site";
import { computeBmr, type BmrConfig } from "./BmrCalculator";
import { computeProtein, type ProteinConfig } from "./ProteinCalculator";
import { addToPlan, foodId, foodsById, planTotals, removeFromPlan, updateCalc, useCalc } from "./calc-store";
import { ResultActions, chip, chipState, useCountUp } from "./calculator-kit";
import { CloseIcon, PlusIcon } from "./ui";

type Props = {
  protein: ProteinConfig;
  bmr: BmrConfig;
  defaultGrams: number;
};

const MAX_MATCHES = 6;
const whole = (n: number) => Math.round(n).toLocaleString("en-IN");
const tenths = (n: number) => String(Math.round(n * 10) / 10);
const label = (f: { name: string; state: string }) => (f.state ? `${f.name} (${f.state})` : f.name);

/** One bar: how far the day's total is towards a target (a range or a single number). */
function TargetBar({
  name,
  value,
  low,
  high,
  unit,
}: {
  name: string;
  value: number;
  low: number;
  high: number;
  unit: string;
}) {
  const scale = Math.max(high * 1.15, value, 1);
  const pct = (n: number) => `${Math.min(100, (n / scale) * 100)}%`;
  // Within 5% of a single-number target counts as on target.
  const lowOk = low === high ? low * 0.95 : low;
  const highOk = low === high ? high * 1.05 : high;
  const status =
    value < lowOk
      ? `${whole(low - value)} ${unit} to go`
      : value > highOk
        ? `${whole(value - high)} ${unit} over`
        : "On target";
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3 text-sm">
        <span className="font-medium">
          {name}{" "}
          <span className="text-muted">
            {whole(value)} of {low === high ? whole(low) : `${whole(low)}–${whole(high)}`} {unit}
          </span>
        </span>
        <span className={status === "On target" ? "font-semibold text-accent" : "text-muted"}>{status}</span>
      </div>
      <div className="relative mt-2 h-2.5 overflow-hidden rounded-full bg-line/70">
        {/* The target zone, then the day's total on top of it. */}
        <div
          className="absolute inset-y-0 bg-accent/20"
          style={{ left: pct(lowOk), width: `calc(${pct(highOk)} - ${pct(lowOk)})` }}
        />
        <div
          className="absolute inset-y-0 left-0 rounded-full bg-accent transition-[width] duration-500"
          style={{ width: pct(value) }}
        />
      </div>
    </div>
  );
}

/** Pick foods and amounts; shows the day's totals against the calculators' targets. */
export function MealBuilder({ protein, bmr, defaultGrams }: Props) {
  const s = useCalc();
  const [query, setQuery] = useState("");
  const searchId = useId();
  const listId = useId();

  const items = s.plan.flatMap((i) => {
    const food = foodsById.get(i.food);
    return food ? [{ ...i, data: food }] : [];
  });
  const totals = planTotals(s.plan);
  const kcalShown = useCountUp(Math.round(totals.kcal));

  const p = computeProtein(s, protein);
  const b = computeBmr(s, bmr);
  const goalIndex = bmr.goals[s.calorieGoal] ? s.calorieGoal : 1;
  const kcalTarget = b.ready ? b.targets[goalIndex].kcal : 0;

  const q = query.trim().toLowerCase();
  const inPlan = new Set(s.plan.map((i) => i.food));
  const matches = q
    ? foods.filter((f) => !inPlan.has(foodId(f)) && label(f).toLowerCase().includes(q)).slice(0, MAX_MATCHES)
    : [];

  function add(id: string) {
    addToPlan(id, defaultGrams);
    setQuery("");
    // Move to the new food's amount, so it can be typed straight away.
    requestAnimationFrame(() => document.getElementById(`grams-${id}`)?.focus());
  }

  // Share of calories from protein, carbs and fat.
  const split = [
    { name: "Protein", kcal: totals.protein * 4, className: "bg-accent" },
    { name: "Carbs", kcal: totals.carbs * 4, className: "bg-fg/70" },
    { name: "Fat", kcal: totals.fat * 9, className: "bg-muted/40" },
  ];
  const splitTotal = split.reduce((n, x) => n + x.kcal, 0) || 1;

  return (
    <div data-reveal className="mt-10 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
      {/* Foods */}
      <div className="rounded-3xl border border-line bg-surface p-6 sm:p-8">
        <label htmlFor={searchId} className="block text-sm font-medium">
          Add a food
        </label>
        <input
          id={searchId}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && matches[0]) {
              e.preventDefault();
              add(foodId(matches[0]));
            }
          }}
          placeholder="Search, e.g. rice, egg, paneer"
          aria-controls={listId}
          autoComplete="off"
          className="mt-2 block h-12 w-full rounded-xl border border-line bg-canvas px-4 text-base text-fg placeholder:text-muted/60 focus:border-fg focus:outline-none"
        />
        <ul id={listId} aria-label="Matching foods" className={matches.length ? "mt-2 grid gap-1.5" : "hidden"}>
          {matches.map((f) => (
            <li key={foodId(f)}>
              <button
                type="button"
                onClick={() => add(foodId(f))}
                className="flex w-full items-center gap-3 rounded-xl border border-line px-3 py-2 text-left text-sm transition hover:border-fg"
              >
                <PlusIcon className="size-4 text-accent" />
                <span className="flex-1">
                  {f.name} <span className="text-muted">{f.state}</span>
                </span>
                <span className="shrink-0 text-xs text-muted tabular-nums">
                  {tenths(f.protein)} g protein · {whole(f.kcal)} kcal per 100 g
                </span>
              </button>
            </li>
          ))}
        </ul>
        {q && !matches.length ? (
          <p className="mt-2 text-sm text-muted" role="status">
            No foods match &ldquo;{query.trim()}&rdquo;
            {inPlan.size ? " that aren't already added" : ""}.
          </p>
        ) : null}

        <div className="mt-6 flex items-baseline justify-between gap-3">
          <h3 className="text-sm font-semibold tracking-wider text-muted uppercase">
            Your day {items.length ? `(${items.length})` : ""}
          </h3>
          {items.length ? (
            <button
              type="button"
              onClick={() => updateCalc({ plan: [] })}
              className="text-sm text-muted underline-offset-4 hover:text-fg hover:underline"
            >
              Clear all
            </button>
          ) : null}
        </div>
        {items.length ? (
          <ul className="mt-3 divide-y divide-line border-y border-line">
            {items.map((i) => {
              const g = Number(i.grams) || 0;
              return (
                <li key={i.food} className="flex items-center gap-3 py-3">
                  <div className="min-w-0 flex-1">
                    <p className="font-medium">
                      {i.data.name} <span className="text-sm font-normal text-muted">{i.data.state}</span>
                    </p>
                    <p className="text-sm text-muted tabular-nums">
                      {whole((i.data.kcal * g) / 100)} kcal · {tenths((i.data.protein * g) / 100)} g protein
                    </p>
                  </div>
                  <label className="relative shrink-0">
                    <span className="sr-only">Grams of {label(i.data)}</span>
                    <input
                      id={`grams-${i.food}`}
                      type="text"
                      inputMode="numeric"
                      value={i.grams}
                      onChange={(e) => {
                        const v = e.target.value.replace(/\D/g, "").slice(0, 4);
                        updateCalc((st) => ({
                          plan: st.plan.map((x) => (x.food === i.food ? { ...x, grams: v } : x)),
                        }));
                      }}
                      onFocus={(e) => e.target.select()}
                      className="h-10 w-20 rounded-lg border border-line bg-canvas pr-7 pl-3 text-right text-base tabular-nums focus:border-fg focus:outline-none"
                    />
                    <span className="pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2 text-sm text-muted">
                      g
                    </span>
                  </label>
                  <button
                    type="button"
                    onClick={() => removeFromPlan(i.food)}
                    aria-label={`Remove ${label(i.data)}`}
                    className="grid size-9 shrink-0 place-items-center rounded-full text-muted transition hover:bg-subtle hover:text-fg"
                  >
                    <CloseIcon className="size-4" />
                  </button>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="mt-3 rounded-xl border border-dashed border-line px-4 py-6 text-center text-sm text-muted">
            Nothing added yet. Search above, or tap <span className="font-semibold text-fg">+</span> next to any food in
            the table below.
          </p>
        )}
      </div>

      {/* Totals */}
      <div className="rounded-3xl border border-accent/25 bg-accent/[0.05] p-6 sm:p-8" aria-live="polite">
        <p className="text-sm font-semibold tracking-[0.2em] text-accent uppercase">Your day adds up to</p>
        <p className="mt-2 font-display text-5xl font-bold sm:text-6xl">{whole(kcalShown)} kcal</p>
        <dl className="mt-4 grid grid-cols-3 gap-3">
          {[
            ["Protein", totals.protein],
            ["Carbs", totals.carbs],
            ["Fat", totals.fat],
          ].map(([name, value]) => (
            <div key={name} className="rounded-2xl border border-line bg-surface px-4 py-3">
              <dt className="text-xs text-muted uppercase">{name}</dt>
              <dd className="font-display text-2xl font-bold tabular-nums">{whole(value as number)} g</dd>
            </div>
          ))}
        </dl>

        {totals.kcal > 0 ? (
          <div className="mt-5">
            <div className="flex h-2.5 overflow-hidden rounded-full" aria-hidden="true">
              {split.map((x) => (
                <div
                  key={x.name}
                  className={`${x.className} transition-[width] duration-500`}
                  style={{ width: `${(x.kcal / splitTotal) * 100}%` }}
                />
              ))}
            </div>
            <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
              {split.map((x) => (
                <span key={x.name} className="inline-flex items-center gap-1.5">
                  <span className={`size-2 rounded-full ${x.className}`} aria-hidden="true" />
                  {x.name} {Math.round((x.kcal / splitTotal) * 100)}% of calories
                </span>
              ))}
            </p>
          </div>
        ) : null}

        <h3 className="mt-8 text-sm font-semibold tracking-wider text-muted uppercase">Against your targets</h3>
        {b.ready ? (
          <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Calorie target">
            {b.targets.map((t, i) => (
              <button
                key={t.label}
                type="button"
                aria-pressed={goalIndex === i}
                onClick={() => updateCalc({ calorieGoal: i })}
                className={`${chip} py-1.5 ${chipState(goalIndex === i)}`}
              >
                {t.label}
              </button>
            ))}
          </div>
        ) : null}
        <div className="mt-4 grid gap-4">
          {b.ready ? (
            <TargetBar name="Calories" value={totals.kcal} low={kcalTarget} high={kcalTarget} unit="kcal" />
          ) : null}
          {p.ready ? <TargetBar name="Protein" value={totals.protein} low={p.low} high={p.high} unit="g" /> : null}
        </div>
        {!b.ready || !p.ready ? (
          <p className="mt-3 text-sm text-muted">
            Fill in the{" "}
            {!p.ready ? (
              <a href="#protein" className="font-medium text-fg underline underline-offset-4">
                protein calculator
              </a>
            ) : null}
            {!p.ready && !b.ready ? " and " : ""}
            {!b.ready ? (
              <a href="#bmr" className="font-medium text-fg underline underline-offset-4">
                BMR calculator
              </a>
            ) : null}{" "}
            to compare your day with your targets.
          </p>
        ) : null}

        {items.length ? (
          <ResultActions
            tool="meal builder"
            hash="meal"
            lines={[
              ...items.map((i) => `${Number(i.grams) || 0} g ${label(i.data)}`),
              `Total: ${whole(totals.kcal)} kcal, ${whole(totals.protein)} g protein, ${whole(totals.carbs)} g carbs, ${whole(totals.fat)} g fat`,
              ...(b.ready
                ? [`Calorie target (${b.targets[goalIndex].label.toLowerCase()}): ${whole(kcalTarget)} kcal`]
                : []),
              ...(p.ready ? [`Protein target: ${p.low}–${p.high} g`] : []),
            ]}
          />
        ) : null}
      </div>
    </div>
  );
}
