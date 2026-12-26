type Umami = { track: (event: string, data?: Record<string, string>) => unknown };

/**
 * Counts an action in Umami. Does nothing when tracking is off or blocked.
 * Never pass anything personal, like names, numbers or calculator values.
 */
export function track(event: "form-sent" | "quiz-finished", data?: Record<string, string>) {
  try {
    (window as { umami?: Umami }).umami?.track(event, data);
  } catch {
    // Counting must never break the page.
  }
}
