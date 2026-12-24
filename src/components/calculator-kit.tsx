"use client";

import { useEffect, useId, useRef, useState } from "react";
import { resultsShare, site } from "@/content/site";
import { DEFAULTS, clearCalc, toSearch, useCalc } from "./calc-store";
import { ChatIcon, LinkIcon, buttonStyles } from "./ui";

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

export { useCalc, updateCalc } from "./calc-store";

/**
 * Under each result: send the numbers to the coach on WhatsApp, already
 * typed out, or share a link that reopens the page with the same numbers.
 */
export function ResultActions({ tool, lines, hash }: { tool: string; lines: string[]; hash: string }) {
  const s = useCalc();
  const [status, setStatus] = useState<"" | "copied">("");
  // Results only show after the page has loaded in the browser, so the
  // address is always available here.
  const link = typeof window === "undefined" ? "" : `${location.origin}${location.pathname}?${toSearch(s)}#${hash}`;
  const text = [
    resultsShare.intro.replace("{tool}", tool),
    "",
    ...lines.map((l) => `• ${l}`),
    "",
    `${resultsShare.linkLabel}: ${link}`,
    "",
    resultsShare.outro,
  ].join("\n");
  const whatsappUrl = `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(text)}`;

  async function share() {
    // Phones get the system share sheet (WhatsApp, Instagram, Messages...).
    if (navigator.share && matchMedia("(pointer: coarse)").matches) {
      try {
        await navigator.share({ title: `My ${tool} results`, url: link });
        return;
      } catch (e) {
        if ((e as Error).name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(link);
      setStatus("copied");
      setTimeout(() => setStatus(""), 2500);
    } catch {
      window.prompt("Copy this link:", link);
    }
  }

  return (
    <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className={buttonStyles.primary}>
        <ChatIcon />
        {resultsShare.sendLabel}
      </a>
      <button type="button" onClick={share} className={buttonStyles.secondary}>
        <LinkIcon />
        {status === "copied" ? resultsShare.copiedLabel : resultsShare.shareLabel}
      </button>
      <span className="sr-only" role="status">
        {status === "copied" ? resultsShare.copiedLabel : ""}
      </span>
    </div>
  );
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
            error
              ? "border-red-600 focus:border-red-600 dark:border-red-400 dark:focus:border-red-400"
              : "border-line focus:border-fg"
          }`}
        />
        <span className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-muted">{unit}</span>
      </div>
      {error || hint ? (
        <p id={hintId} className={`mt-2 text-sm ${error ? "text-red-600 dark:text-red-400" : "text-muted"}`}>
          {error || hint}
        </p>
      ) : null}
    </div>
  );
}

/** Tells returning visitors their numbers are kept, with a way to clear them. */
export function SavedNotice() {
  const s = useCalc();
  if (s === DEFAULTS) return null;
  return (
    <p className="mb-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted" role="status">
      <span>Your numbers are saved on this device only, so they&apos;re here next time.</span>
      <button
        type="button"
        onClick={clearCalc}
        className="font-medium text-fg underline underline-offset-4 hover:text-accent"
      >
        Clear my numbers
      </button>
    </p>
  );
}
