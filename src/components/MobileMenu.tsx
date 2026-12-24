"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * A drop-down menu (the phone menu, the language menu). It's a <details> element, so it opens and closes without
 * JavaScript; this adds closing it when a link inside is tapped, when you tap
 * anywhere else on the page, and on Escape.
 */
export function MobileMenu({
  summary,
  children,
  className = "group relative lg:hidden",
}: {
  summary: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const details = ref.current;
    if (!details) return;
    const close = () => {
      details.open = false;
    };
    const onPointerDown = (e: PointerEvent) => {
      if (details.open && !details.contains(e.target as Node)) close();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && details.open) {
        close();
        details.querySelector("summary")?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <details
      ref={ref}
      className={className}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("a")) e.currentTarget.open = false;
      }}
    >
      {summary}
      {children}
    </details>
  );
}
