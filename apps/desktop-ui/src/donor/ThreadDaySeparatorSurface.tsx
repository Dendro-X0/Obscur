/**
 * C1 / PB8V1 — presentational thread day separator (beta.7 pill cue).
 * Props only · ≠ Soft L3 invent · ≠ clock sync Pass · ≠ Search rewrite.
 */

import { cn } from "@dweb/ui-kit/cn";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";

export type ThreadDaySeparatorSurfaceProps = Readonly<{
  label: string;
  sticky?: boolean;
}>;

export function ThreadDaySeparatorSurface(props: ThreadDaySeparatorSurfaceProps) {
  const label = props.label.trim();
  if (!label) {
    return null;
  }
  const sticky = props.sticky === true;
  return (
    <div
      className={cn(
        "pt-thread-day-separator thread-day-separator-surface thread-day-separator-surface--pb8v1",
        "flex items-center justify-center py-3",
        sticky ? "pt-thread-day-separator-sticky" : null,
      )}
      data-testid="thread-day-separator"
      data-c1-donor="true"
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-sticky={sticky ? "true" : "false"}
      role="separator"
      aria-label={label}
    >
      <span
        className={cn(
          "pt-thread-day-separator-label",
          "rounded-full border border-border/60 bg-card/80 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground backdrop-blur-md",
        )}
      >
        {label}
      </span>
    </div>
  );
}
