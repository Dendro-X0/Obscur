/**
 * U7 / TPD1 / T14 / PB8V1 — presentational presence / last-seen label.
 * Props only · ≠ Soft L3 invent · ≠ presence sync Pass · ≠ Search rewrite.
 */

import { cn } from "@dweb/ui-kit/cn";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import { TYPING_PRESENCE_DELIVERY_POLISH_WAVE1_STAMP } from "../typing-presence-delivery-polish-wave1";

export type PresenceLabelTone =
  | "online"
  | "recent"
  | "away"
  | "offline"
  | "unknown";

export type PresenceLabelSurfaceProps = Readonly<{
  label: string;
  tone?: PresenceLabelTone;
  className?: string;
}>;

export function PresenceLabelSurface(props: PresenceLabelSurfaceProps) {
  const label = props.label.trim();
  if (!label) {
    return null;
  }
  const tone = props.tone ?? "unknown";
  return (
    <span
      className={cn(
        "pt-presence-label presence-label-surface presence-label-surface--pb8v1",
        `pt-presence-label--${TYPING_PRESENCE_DELIVERY_POLISH_WAVE1_STAMP}`,
        `presence-label-surface--${TYPING_PRESENCE_DELIVERY_POLISH_WAVE1_STAMP}`,
        "inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground",
        props.className,
      )}
      data-testid="presence-label"
      data-u7-donor="true"
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-obscur-visual={`${TYPING_PRESENCE_DELIVERY_POLISH_WAVE1_STAMP} ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-tone={tone}
      aria-label={label}
    >
      <span
        className={cn(
          "h-1.5 w-1.5 shrink-0 rounded-full",
          tone === "online" && "bg-emerald-500",
          tone === "recent" && "bg-emerald-400",
          tone === "away" && "bg-amber-400",
          tone === "offline" && "bg-zinc-400 dark:bg-zinc-500",
          tone === "unknown" && "bg-zinc-300 dark:bg-zinc-600",
        )}
        aria-hidden
      />
      {label}
    </span>
  );
}
