"use client";

import { useSyncExternalStore } from "react";
import { foods, type Food } from "@/content/site";

/**
 * Everything typed into the nutrition tools on /macros, in one place so the
 * calculators and the meal builder share it. It's saved in the browser
 * (localStorage, on this device only) so returning visitors don't retype it,
 * and can be put in a link (?w=70&h=170...) that reopens the same results.
 */
export type PlanItem = { food: string; grams: string };
export type CalcState = {
  weight: string;
  height: string;
  age: string;
  sex: "" | "male" | "female";
  proteinGoal: number;
  meals: number;
  activity: number;
  exercise: number;
  weather: number;
  calorieGoal: number;
  plan: PlanItem[];
};

export const DEFAULTS: CalcState = {
  weight: "",
  height: "",
  age: "",
  sex: "",
  proteinGoal: 0,
  meals: 4,
  activity: 1,
  exercise: 1,
  weather: 1,
  calorieGoal: 1,
  plan: [],
};

const STORAGE_KEY = "rakshith-fit:nutrition:v1";
const MAX_PLAN_ITEMS = 40;

/** A short id for a food that stays the same when the list is reordered. */
export const foodId = (f: Pick<Food, "name" | "state">) =>
  `${f.name} ${f.state}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
export const foodsById = new Map(foods.map((f) => [foodId(f), f]));

// Short names used in share links.
const PARAMS = {
  weight: "w",
  height: "h",
  age: "a",
  sex: "s",
  proteinGoal: "pg",
  meals: "ml",
  activity: "act",
  exercise: "ex",
  weather: "wt",
  calorieGoal: "cg",
  plan: "m",
} as const satisfies Record<keyof CalcState, string>;

const numberText = (v: unknown) => (typeof v === "string" && /^\d{0,3}([.,]\d{0,2})?$/.test(v.trim()) ? v.trim() : "");
const index = (v: unknown, fallback: number) => {
  const n = Number(v);
  return Number.isInteger(n) && n >= 0 && n < 20 ? n : fallback;
};

/** Turns anything read from storage or a link into a valid state. */
function clean(raw: Partial<Record<keyof CalcState, unknown>>): CalcState {
  const plan = Array.isArray(raw.plan)
    ? raw.plan
        .filter(
          (p): p is PlanItem => !!p && typeof p === "object" && typeof p.food === "string" && foodsById.has(p.food),
        )
        .map((p) => ({ food: p.food, grams: /^\d{1,4}$/.test(String(p.grams)) ? String(p.grams) : "100" }))
        .slice(0, MAX_PLAN_ITEMS)
    : [];
  return {
    weight: numberText(raw.weight),
    height: numberText(raw.height),
    age: numberText(raw.age),
    sex: raw.sex === "male" || raw.sex === "female" ? raw.sex : "",
    proteinGoal: index(raw.proteinGoal, DEFAULTS.proteinGoal),
    meals: [3, 4, 5].includes(Number(raw.meals)) ? Number(raw.meals) : DEFAULTS.meals,
    activity: index(raw.activity, DEFAULTS.activity),
    exercise: index(raw.exercise, DEFAULTS.exercise),
    weather: index(raw.weather, DEFAULTS.weather),
    calorieGoal: index(raw.calorieGoal, DEFAULTS.calorieGoal),
    plan,
  };
}

/** Reads a share link's query string, or null if it has no calculator values. */
function fromSearch(search: string): CalcState | null {
  const q = new URLSearchParams(search);
  if (!Object.values(PARAMS).some((p) => q.has(p))) return null;
  const raw: Partial<Record<keyof CalcState, unknown>> = {};
  for (const [key, p] of Object.entries(PARAMS) as [keyof CalcState, string][]) {
    const v = q.get(p);
    if (v === null) continue;
    if (key === "plan") {
      raw.plan = v
        .split(",")
        .map((part) => part.split(":"))
        .map(([food, grams]) => ({ food, grams }));
    } else if (key === "sex") {
      raw.sex = v === "m" ? "male" : v === "f" ? "female" : "";
    } else {
      raw[key] = v;
    }
  }
  return clean({ ...DEFAULTS, ...raw });
}

/** The query string for a share link: only values that differ from the defaults. */
export function toSearch(s: CalcState) {
  const q = new URLSearchParams();
  for (const [key, p] of Object.entries(PARAMS) as [keyof CalcState, string][]) {
    if (key === "plan") {
      if (s.plan.length) q.set(p, s.plan.map((i) => `${i.food}:${i.grams || 0}`).join(","));
    } else if (key === "sex") {
      if (s.sex) q.set(p, s.sex[0]);
    } else if (s[key] !== DEFAULTS[key] && s[key] !== "") {
      q.set(p, String(s[key]));
    }
  }
  return q.toString().replace(/%3A/g, ":").replace(/%2C/g, ",");
}

let state: CalcState | null = null;
let openedFromLink = false;
const listeners = new Set<() => void>();

function load(): CalcState {
  const linked = fromSearch(location.search);
  if (linked) {
    openedFromLink = true;
    return linked;
  }
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return clean({ ...DEFAULTS, ...JSON.parse(saved) });
  } catch {
    // Storage blocked or unreadable: start empty.
  }
  return DEFAULTS;
}

function save() {
  try {
    if (!state || state === DEFAULTS) localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Private mode or storage full: the tools still work, just aren't saved.
  }
}

const getSnapshot = () => (state ??= load());
const getServerSnapshot = () => DEFAULTS;

function subscribe(listener: () => void) {
  listeners.add(listener);
  // First subscriber, after the page has loaded: values from a share link are
  // saved, and the link's query string is tidied out of the address bar so a
  // reload shows the visitor's own later changes.
  if (openedFromLink) {
    openedFromLink = false;
    save();
    history.replaceState(history.state, "", location.pathname + location.hash);
    // The results the link fills in make the page taller, so the browser's
    // jump to #section lands short. Jump again once they're drawn.
    const target = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (target) setTimeout(() => target.scrollIntoView(), 100);
  }
  return () => {
    listeners.delete(listener);
  };
}

/** The current values, shared by every tool on the page. */
export function useCalc() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

/** Changes some values; every tool updates and the change is saved. */
export function updateCalc(patch: Partial<CalcState> | ((s: CalcState) => Partial<CalcState>)) {
  const current = getSnapshot();
  state = { ...current, ...(typeof patch === "function" ? patch(current) : patch) };
  save();
  listeners.forEach((l) => l());
}

/** Forgets everything typed into the tools. */
export function clearCalc() {
  state = DEFAULTS;
  save();
  listeners.forEach((l) => l());
}

/** Adds a food to the meal builder (or does nothing if it's already there). */
export function addToPlan(food: string, grams = 100) {
  updateCalc((s) =>
    s.plan.some((i) => i.food === food) || s.plan.length >= MAX_PLAN_ITEMS
      ? {}
      : { plan: [...s.plan, { food, grams: String(grams) }] },
  );
}

export function removeFromPlan(food: string) {
  updateCalc((s) => ({ plan: s.plan.filter((i) => i.food !== food) }));
}

/** Calories, protein, carbs and fat for the foods in the meal builder. */
export function planTotals(plan: PlanItem[]) {
  const t = { kcal: 0, protein: 0, carbs: 0, fat: 0 };
  for (const item of plan) {
    const f = foodsById.get(item.food);
    const g = Number(item.grams) || 0;
    if (!f) continue;
    t.kcal += (f.kcal * g) / 100;
    t.protein += (f.protein * g) / 100;
    t.carbs += (f.carbs * g) / 100;
    t.fat += (f.fat * g) / 100;
  }
  return t;
}
