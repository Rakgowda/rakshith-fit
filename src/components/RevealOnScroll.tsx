"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Fades elements marked `data-reveal` up as they scroll into view, once each.
 * Add a delay with style={{ "--reveal-delay": "120ms" }} to stagger a row.
 * The styles are in globals.css; nothing is hidden unless this runs.
 */
export function RevealOnScroll() {
  const pathname = usePathname();

  useEffect(() => {
    (window as Window & { __revealStarted?: boolean }).__revealStarted = true;
    const items = document.querySelectorAll<HTMLElement>("[data-reveal]:not(.revealed)");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("revealed"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        }
      },
      // Reveal as soon as any part is on screen (above the bottom 8%). A
      // share-of-the-element threshold would never be met by elements taller
      // than the screen, like the food table on a phone.
      { rootMargin: "0px 0px -8% 0px", threshold: 0 },
    );
    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
