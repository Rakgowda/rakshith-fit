"use client";

import { useId, useMemo, useState } from "react";
import type { Food } from "@/content/site";

const ALL = "All";

// Up to one decimal place, without a trailing ".0".
const fmt = (n: number) => String(Math.round(n * 10) / 10);

/** Searchable, filterable table of foods. Renders the full list without JavaScript. */
export function MacroTable({ foods }: { foods: Food[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(ALL);
  const searchId = useId();

  const categories = useMemo(() => [ALL, ...new Set(foods.map((f) => f.category))], [foods]);

  const q = query.trim().toLowerCase();
  const shown = foods.filter(
    (f) =>
      (category === ALL || f.category === category) &&
      (!q || `${f.name} ${f.state}`.toLowerCase().includes(q)),
  );

  const chip = "rounded-full border px-4 py-1.5 text-sm transition";

  return (
    <div className="mt-12">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by food group">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
              className={`${chip} ${
                category === c
                  ? "border-accent bg-accent font-semibold text-ink"
                  : "border-line text-muted hover:border-accent hover:text-white"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <label htmlFor={searchId} className="sr-only">
          Search foods
        </label>
        <input
          id={searchId}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search, e.g. paneer"
          className="h-11 w-full rounded-full border border-line bg-ink px-5 text-base text-white placeholder:text-muted/60 focus:border-accent focus:outline-none lg:w-72"
        />
      </div>

      <div className="mt-6 overflow-x-auto rounded-3xl border border-line bg-ink">
        <table className="w-full text-left text-[13px] sm:text-base">
          <caption className="sr-only">Calories and macros per 100 grams</caption>
          <thead className="bg-panel text-[11px] text-muted uppercase sm:text-xs sm:tracking-wider">
            <tr>
              <th scope="col" className="py-3 pr-1 pl-3 font-semibold sm:px-6">
                Food
              </th>
              <th scope="col" className="px-1 py-3 text-right font-semibold sm:px-4">
                kcal
              </th>
              <th scope="col" className="px-1 py-3 text-right font-semibold text-accent sm:px-4">
                Protein
              </th>
              <th scope="col" className="px-1 py-3 text-right font-semibold sm:px-4">
                Carbs
              </th>
              <th scope="col" className="py-3 pr-3 pl-1 text-right font-semibold sm:pr-6 sm:pl-4">
                Fat
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {shown.map((f) => (
              <tr key={`${f.name}|${f.state}`} className="hover:bg-panel/60">
                <th scope="row" className="py-3 pr-1 pl-3 font-medium sm:px-6">
                  {f.name}
                  {f.state ? <span className="block text-xs font-normal text-muted">{f.state}</span> : null}
                </th>
                <td className="px-1 py-3 text-right text-muted tabular-nums sm:px-4">{fmt(f.kcal)}</td>
                <td className="px-1 py-3 text-right font-semibold text-accent tabular-nums sm:px-4">{fmt(f.protein)}<span className="hidden sm:inline"> g</span></td>
                <td className="px-1 py-3 text-right tabular-nums sm:px-4">{fmt(f.carbs)}<span className="hidden sm:inline"> g</span></td>
                <td className="py-3 pr-3 pl-1 text-right tabular-nums sm:pr-6 sm:pl-4">{fmt(f.fat)}<span className="hidden sm:inline"> g</span></td>
              </tr>
            ))}
          </tbody>
        </table>
        {shown.length === 0 ? (
          <p className="px-6 py-8 text-center text-muted" role="status">
            No foods match &ldquo;{query.trim()}&rdquo;.
          </p>
        ) : null}
      </div>
      <p className="mt-3 text-xs text-muted sm:hidden">Protein, carbs and fat are in grams.</p>
    </div>
  );
}
