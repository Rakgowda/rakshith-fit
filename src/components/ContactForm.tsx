"use client";

import { useState, type FormEvent } from "react";
import { buttonStyles } from "./ui";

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

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const lines = [
      "Hi! I'd like to book a free consult.",
      `Name: ${data.get("name")}`,
      `Phone: ${data.get("phone")}`,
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
          <input name="phone" required type="tel" autoComplete="tel" className={field} placeholder="+91" />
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
