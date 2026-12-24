"use client";

import { useEffect, useSyncExternalStore } from "react";

// The browser's "this site can be installed" event. The script in layout.tsx
// catches it early (it can fire before this component loads) and keeps it on
// window.__installPrompt until the visitor taps the button.
type InstallPrompt = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };
type InstallWindow = Window & { __installPrompt?: InstallPrompt | null };

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Registers the service worker (src/app/sw.js) that lets the site work offline. */
export function ServiceWorker() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register(`${base}/sw.js`, { scope: `${base}/` }).catch(() => {
      // Offline support is a bonus; the site works without it.
    });
  }, []);
  return null;
}

function subscribe(onChange: () => void) {
  const w = window as InstallWindow;
  const onPrompt = (e: Event) => {
    e.preventDefault();
    w.__installPrompt = e as InstallPrompt;
    onChange();
  };
  const onInstalled = () => {
    w.__installPrompt = null;
    onChange();
  };
  window.addEventListener("beforeinstallprompt", onPrompt);
  window.addEventListener("appinstalled", onInstalled);
  return () => {
    window.removeEventListener("beforeinstallprompt", onPrompt);
    window.removeEventListener("appinstalled", onInstalled);
  };
}

// What to offer: Chrome/Edge/Samsung give a real install prompt; iPhones and
// iPads can only install from Safari's Share menu, so they get a hint.
function getOffer(): "prompt" | "ios" | null {
  const w = window as InstallWindow;
  if (matchMedia("(display-mode: standalone)").matches || (navigator as { standalone?: boolean }).standalone)
    return null;
  if (w.__installPrompt) return "prompt";
  const ios =
    /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Mac/.test(navigator.userAgent));
  return ios ? "ios" : null;
}

/** "Install the app" in the footer, shown only where the browser allows it. */
export function InstallAppButton() {
  const offer = useSyncExternalStore(subscribe, getOffer, () => null);
  if (offer === "ios") {
    return (
      <p className="mt-4 text-sm text-muted">
        Use it like an app: tap <span className="font-medium text-fg">Share</span>, then{" "}
        <span className="font-medium text-fg">Add to Home Screen</span>.
      </p>
    );
  }
  if (offer !== "prompt") return null;
  return (
    <button
      type="button"
      onClick={async () => {
        const w = window as InstallWindow;
        const prompt = w.__installPrompt;
        if (!prompt) return;
        await prompt.prompt();
        await prompt.userChoice;
        w.__installPrompt = null;
        window.dispatchEvent(new Event("appinstalled"));
      }}
      className="mt-4 inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-medium transition hover:border-fg"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="size-4"
      >
        <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
      </svg>
      Install the app
    </button>
  );
}
