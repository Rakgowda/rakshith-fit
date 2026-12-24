"use client";

import { createContext, useContext, useEffect, useId, useRef, useState, type ReactNode } from "react";

// Shared pieces for the calculators on the /macros page.

export const LIMITS = {
  weight: { min: 30, max: 250 },
  height: { min: 120, max: 230 },
  age: { min: 10, max: 110 },
};

export const rangeError = (name: string, unit: string, { min, max }: { min: number; max: number }) =>
  `Enter ${name} between ${min} and ${max} ${unit}.`;

export const chip = "rounded-full border px-4 py-2 text-sm transition";
export const chipState = (on: boolean) =>
  on ? "border-fg bg-fg font-semibold text-canvas" : "border-line text-muted hover:border-fg hover:text-fg";

/**
 * Weight, height and age typed into one calculator fill in the others, so
 * nobody has to enter them twice. Wrap the calculators in <BodyStatsProvider>.
 */
type BodyStats = {
  weight: string;
  height: string;
  age: string;
  setWeight: (v: string) => void;
  setHeight: (v: string) => void;
  setAge: (v: string) => void;
};
const BodyStatsContext = createContext<BodyStats | null>(null);

export function BodyStatsProvider({ children }: { children: ReactNode }) {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [age, setAge] = useState("");
  return (
    <BodyStatsContext.Provider value={{ weight, height, age, setWeight, setHeight, setAge }}>
      {children}
    </BodyStatsContext.Provider>
  );
}

export function useBodyStats() {
  const stats = useContext(BodyStatsContext);
  if (!stats) throw new Error("Calculators must be inside <BodyStatsProvider>");
  return stats;
}

/**
 * Counts smoothly from the last value shown to `target` when it changes,
 * or jumps straight there for people who prefer reduced motion.
 */
export function useCountUp(target: number, duration = 450) {
  const [shown, setShown] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    const start = from.current;
    if (start === target) return;
    // With reduced motion the first frame jumps straight to the target.
    const length = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : duration;
    let frame = 0;
    const t0 = performance.now();
    const step = (now: number) => {
      const p = length ? Math.min(1, (now - t0) / length) : 1;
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
export function readField(raw: string, { min, max }: { min: number; max: number }) {
  if (raw.trim() === "") return { state: "empty" as const, value: 0 };
  const value = Number(raw.replace(",", "."));
  if (!Number.isFinite(value) || value < min || value > max) return { state: "invalid" as const, value: 0 };
  return { state: "ok" as const, value };
}

export function NumberField({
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

