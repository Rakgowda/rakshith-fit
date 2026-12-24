"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChatIcon } from "./ui";

/**
 * Round WhatsApp button in the corner on phones and tablets, so visitors can
 * message the coach from anywhere. It steps aside while the contact form or
 * footer is on screen (they have their own WhatsApp links) and while someone
 * is typing, so it never covers a field.
 */
export function WhatsAppButton({ whatsapp, message }: { whatsapp: string; message: string }) {
  const [covered, setCovered] = useState(false);
  const [typing, setTyping] = useState(false);
  // The layout stays mounted between pages, so look for the new page's
  // contact form and footer after each navigation.
  const pathname = usePathname();

  useEffect(() => {
    const seen = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) seen.add(e.target);
        else seen.delete(e.target);
      }
      setCovered(seen.size > 0);
    });
    document.querySelectorAll("#contact, footer").forEach((el) => observer.observe(el));

    const isField = (el: EventTarget | null) =>
      el instanceof HTMLElement && (el.matches("input, textarea, select") || el.isContentEditable);
    const onFocusIn = (e: FocusEvent) => setTyping(isField(e.target));
    const onFocusOut = () => setTyping(false);
    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("focusout", onFocusOut);
    return () => {
      observer.disconnect();
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("focusout", onFocusOut);
    };
  }, [pathname]);

  const hidden = covered || typing;
  return (
    <a
      href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Coach Rakshith on WhatsApp"
      aria-hidden={hidden || undefined}
      tabIndex={hidden ? -1 : undefined}
      className={`fixed right-4 bottom-4 z-40 grid size-14 place-items-center rounded-full bg-accent text-canvas shadow-[0_10px_30px_-8px_rgb(0_0_0/0.45)] transition duration-300 hover:scale-105 lg:hidden ${
        hidden ? "pointer-events-none translate-y-4 scale-90 opacity-0" : "opacity-100"
      }`}
      style={{ marginBottom: "env(safe-area-inset-bottom)" }}
    >
      <ChatIcon className="size-7" />
    </a>
  );
}
