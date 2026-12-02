/**
 * U6 — presentational typing indicator (PWA typing cue donor pattern).
 * Props only · ≠ Soft L3 invent · ≠ typing sync Pass · ≠ Tor Verified.
 */

import { cn } from "@dweb/ui-kit/cn";

export type TypingIndicatorSurfaceProps = Readonly<{
  label: string;
  className?: string;
}>;

export function TypingIndicatorSurface(props: TypingIndicatorSurfaceProps) {
  const label = props.label.trim();
  if (!label) {
    return null;
  }
  return (
    <div
      className={cn("pt-typing-indicator", "typing-indicator-surface", props.className)}
      data-testid="typing-indicator"
      data-u6-donor="true"
      aria-live="polite"
      aria-label={label}
    >
      <span className="pt-typing-indicator-dots" aria-hidden>
        <span className="pt-typing-indicator-dot" />
        <span className="pt-typing-indicator-dot" />
        <span className="pt-typing-indicator-dot" />
      </span>
      <span
        className="pt-typing-indicator-label muted"
        data-testid="typing-indicator-label"
      >
        {label}
      </span>
    </div>
  );
}
