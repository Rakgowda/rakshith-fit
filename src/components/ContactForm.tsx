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
 * A select styled like the text inputs: no native chrome, so the text starts
 * at the same place in every browser (Safari indents native selects), with
 * our own chevron on the right.
 */
function SelectField({
  name,
  options,
  defaultValue,
  className,
}: {
  name: string;
  options: string[];
  defaultValue: string;
  className: string;
}) {
  return (
    <span className="relative mt-2 block">
      <select
        name={name}
        defaultValue={defaultValue}
        className={`${className.replace("mt-2 ", "")} cursor-pointer appearance-none truncate pr-11`}
      >
        {options.map((o) => (
          <option key={o} value={o} className="bg-surface text-fg">
            {o}
          </option>
        ))}
      </select>
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-muted"
      >
        <path d="m5 7.5 5 5 5-5" />
      </svg>
    </span>
  );
}

/**
 * Sends enquiries straight to WhatsApp, so the site needs no backend
 * and works on any host. To collect enquiries by email instead, post the
 * form data to a service like Formspree or to a Next.js route handler.
 */
export function ContactForm({ whatsapp, goals, plans }: Props) {
  // The WhatsApp link from the last submit, kept so we can show it as a
  // fallback in case the browser blocked the new tab.
  const [sentUrl, setSentUrl] = useState("");
  const [phone, setPhone] = useState("");
  const [phoneTouched, setPhoneTouched] = useState(false);
  const phoneErrorId = useId();
  const currentPhoneError = phoneTouched ? phoneError(phone) : "";

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const nameInput = form.querySelector<HTMLInputElement>('input[name="name"]');
    const name = nameInput?.value.trim() ?? "";
    if (!name) {
      nameInput?.setCustomValidity("Please enter your name.");
      nameInput?.reportValidity();
      return;
    }
    const mobile = normalizeIndianMobile(phone);
    if (!mobile) {
      setPhoneTouched(true);
      setSentUrl("");
      form.querySelector<HTMLInputElement>('input[name="phone"]')?.focus();
      return;
    }
    const data = new FormData(form);
    const message = String(data.get("message") ?? "").trim();
    const lines = [
      "Hi! I'd like to book a free consult.",
      `Name: ${name}`,
      `Phone: +91 ${mobile}`,
      `Goal: ${data.get("goal")}`,
      `Interested in: ${data.get("plan")}`,
      message ? `About me: ${message}` : "",
    ].filter(Boolean);

    const url = `https://wa.me/${whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setSentUrl(url);
  }

  const field =
    "mt-2 block h-12 w-full rounded-xl border border-line bg-canvas px-4 text-base leading-6 font-normal text-fg placeholder:text-muted/60 focus:border-fg focus:outline-none";

  return (
    <form onSubmit={handleSubmit} data-reveal className="rounded-3xl border border-line bg-surface p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-medium">
          Your name
          <input
            name="name"
            required
            autoComplete="name"
            className={field}
            placeholder="Full name"
            onInput={(e) => e.currentTarget.setCustomValidity("")}
          />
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
            className={`${field} ${currentPhoneError ? "border-red-600 focus:border-red-600 dark:border-red-400 dark:focus:border-red-400" : ""}`}
            placeholder="98765 43210"
          />
          {currentPhoneError && (
            <span id={phoneErrorId} className="mt-2 block text-sm font-normal text-red-600 dark:text-red-400">
              {currentPhoneError}
            </span>
          )}
        </label>
        <label className="block text-sm font-medium sm:col-span-2">
          Main goal
          <SelectField name="goal" defaultValue={goals[0]} options={goals} className={field} />
        </label>
        <label className="block text-sm font-medium sm:col-span-2">
          Program
          <SelectField
            name="plan"
            defaultValue="Not sure yet"
            options={["Not sure yet", ...plans]}
            className={field}
          />
        </label>
        <label className="block text-sm font-medium sm:col-span-2">
          Tell me about your routine (optional)
          <textarea
            name="message"
            rows={4}
            className={`${field} h-auto py-3`}
            placeholder="Your job, how often you train now, any injuries..."
          />
        </label>
      </div>
      <button type="submit" className={`${buttonStyles.primary} mt-6 w-full`}>
        Send on WhatsApp
      </button>
      <p role="status" className="mt-4 text-center text-sm text-muted">
        {sentUrl ? (
          <>
            WhatsApp should have opened in a new tab. Just press send there.{" "}
            <a href={sentUrl} target="_blank" rel="noopener noreferrer" className="text-fg underline decoration-accent underline-offset-4">
              Didn&apos;t open? Tap here.
            </a>
          </>
        ) : (
          "No spam. Your details only go to me."
        )}
      </p>
    </form>
  );
}
