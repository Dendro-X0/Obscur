/**
 * U6 / TPD1 / T14 / PB8V1 — presentational typing indicator (beta.7 cue).
 * Props only · semantic densify · ≠ Soft L3 invent · ≠ typing sync Pass · ≠ Search.
 */

import { cn } from "@dweb/ui-kit/cn";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import { TYPING_PRESENCE_DELIVERY_POLISH_WAVE1_STAMP } from "../typing-presence-delivery-polish-wave1";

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
      className={cn(
        "pt-typing-indicator typing-indicator-surface typing-indicator-surface--pb8v1",
        `pt-typing-indicator--${TYPING_PRESENCE_DELIVERY_POLISH_WAVE1_STAMP}`,
        `typing-indicator-surface--${TYPING_PRESENCE_DELIVERY_POLISH_WAVE1_STAMP}`,
        "inline-flex items-center gap-2 rounded-2xl border border-border/50 bg-card/70 px-3 py-1.5 backdrop-blur-md",
        props.className,
      )}
      data-testid="typing-indicator"
      data-u6-donor="true"
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-obscur-visual={`${TYPING_PRESENCE_DELIVERY_POLISH_WAVE1_STAMP} ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      aria-live="polite"
      aria-label={label}
    >
      <span className="pt-typing-indicator-dots" aria-hidden>
        <span className="pt-typing-indicator-dot" />
        <span className="pt-typing-indicator-dot" />
        <span className="pt-typing-indicator-dot" />
      </span>
      <span
        className="pt-typing-indicator-label text-xs font-medium text-muted-foreground"
        data-testid="typing-indicator-label"
      >
        {label}
      </span>
    </div>
  );
}
