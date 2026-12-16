"use client";

import { useId, useState, type FormEvent } from "react";
import { buttonStyles } from "./ui";

/**
 * Accepts an Indian mobile number: 10 digits starting with 6, 7, 8 or 9.
 * Spaces, dashes, brackets and a leading +91, 91 or 0 are allowed and
 * stripped. Returns the bare 10 digits, or null if the number isn't valid.
 */
export function normalizeIndianMobile(input: string): string | null {
  let digits = input.trim();
  if (!/^\+?[\d\s()-]+$/.test(digits)) return null;
  digits = digits.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
  else if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
  return /^[6-9]\d{9}$/.test(digits) ? digits : null;
}

function phoneError(value: string): string {
  if (!value.trim()) return "Please enter your WhatsApp number.";
  return normalizeIndianMobile(value)
    ? ""
    : "Enter a 10-digit Indian mobile number, like 98765 43210.";
}

type Props = {
  whatsapp: string;
  goals: string[];
  plans: string[];
};

/**
 * Sends enquiries straight to WhatsApp, so the site needs no backend
 * and works on any host. To collect enquiries by email instead, post the
 * form data to a service like Formspree or to a Next.js route handler.
 */
export function ContactForm({ whatsapp, goals, plans }: Props) {
  const [sent, setSent] = useState(false);
  const [phone, setPhone] = useState("");
  const [phoneTouched, setPhoneTouched] = useState(false);
  const phoneErrorId = useId();
  const currentPhoneError = phoneTouched ? phoneError(phone) : "";

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const mobile = normalizeIndianMobile(phone);
    if (!mobile) {
      setPhoneTouched(true);
      setSent(false);
      form.querySelector<HTMLInputElement>('input[name="phone"]')?.focus();
      return;
    }
    const data = new FormData(form);
    const lines = [
      "Hi! I'd like to book a free consult.",
      `Name: ${data.get("name")}`,
      `Phone: +91 ${mobile}`,
      `Goal: ${data.get("goal")}`,
      `Interested in: ${data.get("plan")}`,
      data.get("message") ? `About me: ${data.get("message")}` : "",
    ].filter(Boolean);

    const url = `https://wa.me/${whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setSent(true);
  }

  const field =
    "mt-2 w-full rounded-xl border border-line bg-ink px-4 py-3 text-white placeholder:text-muted/60 focus:border-accent focus:outline-none";

  return (
    <form onSubmit={handleSubmit} className="rounded-3xl border border-line bg-panel p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-medium">
          Your name
          <input name="name" required autoComplete="name" className={field} placeholder="Full name" />
        </label>
        <label className="block text-sm font-medium">
          WhatsApp number
          <input
            name="phone"
            required
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            maxLength={17}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            onBlur={() => setPhoneTouched(true)}
            aria-invalid={currentPhoneError ? true : undefined}
            aria-describedby={currentPhoneError ? phoneErrorId : undefined}
            className={`${field} ${currentPhoneError ? "border-red-400 focus:border-red-400" : ""}`}
            placeholder="98765 43210"
          />
          {currentPhoneError && (
            <span id={phoneErrorId} className="mt-2 block text-sm font-normal text-red-400">
              {currentPhoneError}
            </span>
          )}
        </label>
        <label className="block text-sm font-medium">
          Main goal
          <select name="goal" className={field} defaultValue={goals[0]}>
            {goals.map((g) => (
              <option key={g}>{g}</option>
            ))}
          </select>
        </label>
        <label className="block text-sm font-medium">
          Program
          <select name="plan" className={field} defaultValue="Not sure yet">
            <option>Not sure yet</option>
            {plans.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        </label>
        <label className="block text-sm font-medium sm:col-span-2">
          Tell me about your routine (optional)
          <textarea
            name="message"
            rows={4}
            className={field}
            placeholder="Your job, how often you train now, any injuries..."
          />
        </label>
      </div>
      <button type="submit" className={`${buttonStyles.primary} mt-6 w-full`}>
        Send on WhatsApp
      </button>
      <p role="status" className="mt-4 text-center text-sm text-muted">
        {sent ? "WhatsApp should have opened in a new tab. Just press send there." : "No spam. Your details only go to me."}
      </p>
    </form>
  );
}
