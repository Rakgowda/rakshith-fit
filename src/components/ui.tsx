import type { CSSProperties, ReactNode } from "react";

/** Staggers scroll reveals in a row: the nth item waits n × step ms. */
export const revealDelay = (index: number, step = 90) => ({ "--reveal-delay": `${index * step}ms` }) as CSSProperties;

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  center = false,
  as: Heading = "h2",
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  center?: boolean;
  /** Use "h1" when this is the page's main title. */
  as?: "h1" | "h2";
}) {
  return (
    <div data-reveal className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      <p className="text-sm font-semibold tracking-[0.2em] text-accent uppercase">{eyebrow}</p>
      <Heading className="mt-3 font-display text-3xl leading-tight font-semibold tracking-tight uppercase sm:text-5xl">
        {title}
      </Heading>
      {intro ? <p className="mt-4 text-lg text-muted">{intro}</p> : null}
    </div>
  );
}

const base =
  "group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-base font-semibold transition duration-200 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fg";

export const buttonStyles = {
  primary: `${base} bg-fg text-canvas hover:bg-accent`,
  secondary: `${base} border border-line text-fg hover:border-fg hover:text-accent`,
};

/** Instagram glyph, for links to the coach's profile. */
export function InstagramIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
      className={`size-5 shrink-0 ${className}`}
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** "→" that nudges forward when its button is hovered. */
export function ArrowIcon() {
  return (
    <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
      →
    </span>
  );
}

export function CheckIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className={`size-5 shrink-0 ${className}`}>
      <path
        fillRule="evenodd"
        d="M16.7 5.3a1 1 0 0 1 0 1.4l-7.5 7.5a1 1 0 0 1-1.4 0L3.3 9.7a1 1 0 1 1 1.4-1.4l3.8 3.8 6.8-6.8a1 1 0 0 1 1.4 0Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

const strokeIcon = (className: string) => ({
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  className: `size-5 shrink-0 ${className}`,
});

/** Speech bubble, for WhatsApp chat links. */
export function ChatIcon({ className = "" }: { className?: string }) {
  return (
    <svg {...strokeIcon(className)}>
      <path d="M20 11.5a8 8 0 0 1-11.6 7.1L4 20l1.4-4.2A8 8 0 1 1 20 11.5Z" />
      <path d="M9 10h6M9 13.5h4" />
    </svg>
  );
}

/** Chain link, for "share link" buttons. */
export function LinkIcon({ className = "" }: { className?: string }) {
  return (
    <svg {...strokeIcon(className)}>
      <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" />
      <path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
    </svg>
  );
}

export function PlusIcon({ className = "" }: { className?: string }) {
  return (
    <svg {...strokeIcon(className)}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export function CloseIcon({ className = "" }: { className?: string }) {
  return (
    <svg {...strokeIcon(className)}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

/**
 * Shows a piece of text from the content files, turning **stars** into
 * bold and [text](#section) into a link. Lets translations put the bold
 * word or link wherever their sentence needs it.
 */
export function Rich({
  text,
  boldClassName = "font-semibold text-fg",
  linkClassName = "font-medium text-fg underline underline-offset-4",
}: {
  text: string;
  boldClassName?: string;
  linkClassName?: string;
}) {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\))/g);
  return (
    <>
      {parts.map((part, i) => {
        const bold = /^\*\*([^*]+)\*\*$/.exec(part);
        if (bold)
          return (
            <span key={i} className={boldClassName}>
              {bold[1]}
            </span>
          );
        const link = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(part);
        if (link)
          return (
            <a key={i} href={link[2]} className={linkClassName}>
              {link[1]}
            </a>
          );
        return part;
      })}
    </>
  );
}
