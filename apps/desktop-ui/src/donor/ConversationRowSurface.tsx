/**
 * U5 — presentational conversation row (PWA sidebar row donor pattern).
 * Props only · no pin/mute/archive owners · ≠ Soft L3 invent · ≠ presence sync Pass.
 */

import { cn } from "@dweb/ui-kit/cn";
import { ConversationRowPresenceDotSurface } from "./ConversationRowPresenceDotSurface";

export type ConversationRowSurfaceDensity = "default" | "compact";

export type ConversationRowSurfaceProps = Readonly<{
  id: string;
  label: string;
  preview: string;
  selected: boolean;
  onSelect: (id: string) => void;
  unreadCount?: number;
  density?: ConversationRowSurfaceDensity;
  metaTime?: string;
  pinned?: boolean;
  muted?: boolean;
  archived?: boolean;
  hasDraft?: boolean;
  hasNote?: boolean;
  presenceTone?: "online" | "recent" | "away" | "offline" | "unknown" | null;
  className?: string;
}>;

const presenceChip = (tone: NonNullable<ConversationRowSurfaceProps["presenceTone"]>): string => {
  if (tone === "online") return "On";
  if (tone === "recent") return "Recent";
  if (tone === "away") return "Away";
  if (tone === "offline") return "Off";
  return "";
};

export function ConversationRowSurface(props: ConversationRowSurfaceProps) {
  const initial = (props.label.trim()[0] ?? "?").toUpperCase();
  const unread = props.unreadCount ?? 0;
  const density = props.density ?? "default";
  const compact = density === "compact";
  const presenceTone = props.presenceTone ?? null;
  const chip = presenceTone ? presenceChip(presenceTone) : "";
  const labelPrefix = props.pinned
    ? "Pinned · "
    : props.archived
      ? "Archived · "
      : props.muted
        ? "Muted · "
        : props.hasDraft
          ? "Draft · "
          : props.hasNote
            ? "Note · "
            : "";

  return (
    <button
      type="button"
      data-testid="conversation-row"
      data-conversation-id={props.id}
      data-u5-donor="true"
      data-pinned={props.pinned ? "true" : "false"}
      data-muted={props.muted ? "true" : "false"}
      data-archived={props.archived ? "true" : "false"}
      data-has-draft={props.hasDraft ? "true" : "false"}
      data-has-note={props.hasNote ? "true" : "false"}
      data-unread={unread > 0 ? "true" : "false"}
      data-presence-tone={presenceTone ?? undefined}
      data-density={density}
      aria-pressed={props.selected}
      onClick={() => props.onSelect(props.id)}
      data-obscur-visual="v3"
      className={cn(
        "conversation-row-surface group flex w-full cursor-pointer items-center border-b border-black/5 text-left outline-none transition-colors",
        "duration-[var(--motion-fast)] motion-reduce:transition-none",
        "hover:bg-[color-mix(in_oklch,var(--primary)_6%,transparent)] focus-visible:bg-[color-mix(in_oklch,var(--primary)_8%,transparent)]",
        "dark:border-white/5",
        props.selected && "conversation-row-surface-selected bg-[color-mix(in_oklch,var(--primary)_12%,transparent)]",
        compact ? "gap-2 px-2 py-1.5" : "gap-2.5 px-2.5 py-2",
        props.className,
      )}
    >
      <div
        className={cn(
          "relative flex shrink-0 items-center justify-center overflow-hidden rounded-lg",
          "bg-gradient-to-br from-zinc-800 to-black font-black text-white shadow-sm",
          "dark:from-zinc-100 dark:to-zinc-300 dark:text-black",
          compact ? "h-7 w-7 text-[10px]" : "h-9 w-9 text-xs",
        )}
        aria-hidden
      >
        {initial}
        {presenceTone && presenceTone !== "unknown" ? (
          <ConversationRowPresenceDotSurface tone={presenceTone} />
        ) : null}
      </div>
      <div className={cn(
        "flex min-w-0 flex-1 flex-col justify-center",
        compact ? "gap-0 py-0" : "gap-0.5 py-0.5",
      )}
      >
        <div className="flex min-w-0 items-baseline justify-between gap-2">
          <span
            className={cn(
              "flex min-w-0 items-center gap-1.5 truncate font-bold tracking-tight text-zinc-900 dark:text-zinc-100",
              compact ? "text-xs" : "text-sm",
            )}
            data-testid="conversation-row-label"
          >
            <span className="truncate">{`${labelPrefix}${props.label}`}</span>
            {compact && chip ? (
              <span
                className="pt-conversation-row-presence-chip shrink-0 rounded-full bg-zinc-500/15 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-zinc-500 dark:text-zinc-400"
                data-testid="conversation-row-presence-chip"
              >
                {chip}
              </span>
            ) : null}
          </span>
          {props.metaTime?.trim() ? (
            <span
              className={cn(
                "shrink-0 font-medium text-zinc-500 dark:text-zinc-400",
                compact ? "text-[10px]" : "text-[11px]",
              )}
              data-testid="conversation-row-meta-time"
            >
              {props.metaTime.trim()}
            </span>
          ) : null}
        </div>
        <div className="flex items-center justify-between gap-1 overflow-hidden">
          <p
            className={cn(
              "flex-1 truncate font-medium leading-normal text-zinc-600 dark:text-zinc-400",
              compact ? "text-[11px]" : "text-xs",
            )}
            data-testid="conversation-row-preview"
          >
            {props.preview || "No messages yet"}
          </p>
          {unread > 0 ? (
            <span
              className="flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full bg-red-500 px-1.5 text-[10px] font-black text-white shadow-sm ring-2 ring-white dark:ring-black"
              data-testid="conversation-row-unread"
            >
              {unread}
            </span>
          ) : null}
        </div>
      </div>
    </button>
  );
}
