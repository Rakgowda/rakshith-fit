"use client";

import { useEffect, useId, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import type { Food } from "@/content/site";
import { fill } from "@/content/i18n";
import { addToPlan, foodsById, planTotals, removeFromPlan, useCalc } from "./calc-store";
import { useUi } from "./UiProvider";
import { CheckIcon, PlusIcon } from "./ui";

const ALL = "";

// Up to one decimal place, without a trailing ".0".
const fmt = (n: number) => String(Math.round(n * 10) / 10);

/**
 * Searchable, filterable table of foods. Renders the full list without
 * JavaScript. The + on each row adds the food to the meal builder.
 */
export function MacroTable({
  foods,
  categoryNames,
  defaultGrams,
}: {
  foods: Food[];
  // Food group names in the page's language, by their English name.
  categoryNames: Record<string, string>;
  defaultGrams: number;
}) {
  const t = useUi().table;
  const { plan } = useCalc();
  const inPlan = new Set(plan.map((i) => i.food));
  const [added, setAdded] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(ALL);
  const searchId = useId();

  const categories = useMemo(() => [ALL, ...new Set(foods.map((f) => f.category))], [foods]);

  const q = query.trim().toLowerCase();
  const shown = foods.filter((f) => {
    // Match the name in this language or in English ("paneer" works everywhere).
    const english = foodsById.get(f.id);
    const words = `${f.name} ${f.state} ${english ? `${english.name} ${english.state}` : ""}`.toLowerCase();
    return (category === ALL || f.category === category) && (!q || words.includes(q));
  });

  const chip = "rounded-full border px-4 py-1.5 text-sm transition";

  // The "Added" message hides itself after a few seconds.
  useEffect(() => {
    if (!added) return;
    const t = setTimeout(() => setAdded(null), 3500);
    return () => clearTimeout(t);
  }, [added]);
  const totals = planTotals(plan);

  return (
    <div data-reveal className="mt-12">
      <div className="flex flex-col gap-4">
        <label htmlFor={searchId} className="sr-only">
          {t.search}
        </label>
        <input
          id={searchId}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t.searchPlaceholder}
          className="h-11 w-full rounded-full border border-line bg-surface px-5 text-base text-fg placeholder:text-muted/60 focus:border-fg focus:outline-none sm:max-w-sm"
        />
        <div className="flex flex-wrap gap-2" role="group" aria-label={t.filter}>
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
              className={`${chip} ${
                category === c
                  ? "border-fg bg-fg font-semibold text-canvas"
                  : "border-line text-muted hover:border-fg hover:text-fg"
              }`}
            >
              {c === ALL ? t.all : (categoryNames[c] ?? c)}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 overflow-x-auto rounded-3xl border border-line bg-surface">
        <table className="w-full text-left text-[13px] sm:text-base">
          <caption className="sr-only">{t.caption}</caption>
          <thead className="bg-subtle text-[10px] text-muted uppercase min-[360px]:text-[11px] sm:text-xs sm:tracking-wider">
            <tr>
              <th scope="col" className="w-0 py-3 pl-1.5 sm:pl-4">
                <span className="sr-only">{t.addColumn}</span>
              </th>
              <th scope="col" className="py-3 pr-0.5 pl-1 font-semibold sm:pr-6 sm:pl-2">
                {t.food}
              </th>
              <th scope="col" className="px-0.5 py-3 text-right min-[360px]:px-1 font-semibold sm:px-4">
                {t.kcal}
              </th>
              <th scope="col" className="px-0.5 py-3 text-right min-[360px]:px-1 font-semibold text-accent sm:px-4">
                {t.protein}
              </th>
              <th scope="col" className="px-0.5 py-3 text-right min-[360px]:px-1 font-semibold sm:px-4">
                {t.carbs}
              </th>
              <th
                scope="col"
                className="py-3 pr-2 pl-0.5 text-right min-[360px]:pr-3 min-[360px]:pl-1 font-semibold sm:pr-6 sm:pl-4"
              >
                {t.fat}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {shown.map((f) => (
              <tr key={f.id} className="hover:bg-subtle">
                <td className="py-2 pl-1.5 sm:pl-4">
                  {(() => {
                    const id = f.id;
                    const on = inPlan.has(id);
                    const name = f.state ? `${f.name} (${f.state})` : f.name;
                    return (
                      <button
                        type="button"
                        aria-pressed={on}
                        aria-label={fill(on ? t.removeFood : t.add, { food: name })}
                        title={on ? t.inPlanTitle : t.addTitle}
                        onClick={() => {
                          if (on) {
                            removeFromPlan(id);
                            setAdded(null);
                          } else {
                            addToPlan(id, defaultGrams);
                            setAdded(name);
                          }
                        }}
                        className={`grid size-7 place-items-center rounded-full border transition sm:size-8 ${
                          on
                            ? "border-accent bg-accent text-canvas"
                            : "border-line text-muted hover:border-fg hover:text-fg"
                        }`}
                      >
                        {on ? <CheckIcon className="size-4" /> : <PlusIcon className="size-4" />}
                      </button>
                    );
                  })()}
                </td>
                <th scope="row" className="py-3 pr-0.5 pl-1 font-medium sm:pr-6 sm:pl-2">
                  {f.name}
                  {f.state ? <span className="block text-xs font-normal text-muted">{f.state}</span> : null}
                </th>
                <td className="px-0.5 py-3 text-right min-[360px]:px-1 text-muted tabular-nums sm:px-4">
                  {fmt(f.kcal)}
                </td>
                <td className="px-0.5 py-3 text-right min-[360px]:px-1 font-semibold text-accent tabular-nums sm:px-4">
                  {fmt(f.protein)}
                  <span className="hidden sm:inline"> g</span>
                </td>
                <td className="px-0.5 py-3 text-right min-[360px]:px-1 tabular-nums sm:px-4">
                  {fmt(f.carbs)}
                  <span className="hidden sm:inline"> g</span>
                </td>
                <td className="py-3 pr-2 pl-0.5 text-right min-[360px]:pr-3 min-[360px]:pl-1 tabular-nums sm:pr-6 sm:pl-4">
                  {fmt(f.fat)}
                  <span className="hidden sm:inline"> g</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {shown.length === 0 ? (
          <p className="px-6 py-8 text-center text-muted" role="status">
            {fill(t.noMatch, { q: query.trim() })}
          </p>
        ) : null}
      </div>
      <p className="mt-3 text-xs text-muted sm:hidden">{t.gramsNote}</p>

      {/* Confirmation after adding a food, with a way back up to the builder.
          Rendered into <body>, because the table's reveal animation would
          otherwise pin this "fixed" bar to the table instead of the screen. */}
      <p className="sr-only" role="status">
        {added ? fill(t.added, { food: added }) : ""}
      </p>
      {added
        ? createPortal(
            <div className="fixed inset-x-4 bottom-4 z-40 mr-20 motion-safe:animate-[rise_0.3s_ease-out_both] sm:right-auto sm:left-1/2 sm:mr-0 sm:w-max sm:max-w-[calc(100vw-2rem)] sm:-translate-x-1/2 lg:bottom-6">
              <div className="flex items-center gap-3 rounded-2xl bg-fg px-4 py-3 text-sm text-canvas shadow-lg sm:rounded-full sm:px-5">
                <CheckIcon className="size-4 text-canvas" />
                <span className="min-w-0 flex-1 truncate">
                  {fill(t.toast, { food: added, kcal: Math.round(totals.kcal).toLocaleString("en-IN") })}
                </span>
                <a
                  href="#meal"
                  onClick={() => setAdded(null)}
                  className="shrink-0 font-semibold underline underline-offset-4"
                >
                  {t.view}
                </a>
              </div>
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}
