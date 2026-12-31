/**
 * U5 / PB8V1 — presentational conversation row.
 * Donor: v2.0.0-beta.7 ConversationRow (circular avatar · ONLINE/OFFLINE · preview).
 * Props only · no pin/mute/archive owners · ≠ Soft L3 invent · ≠ presence sync Pass.
 */

import { cn } from "@dweb/ui-kit/cn";
import { ConversationRowPresenceDotSurface } from "./ConversationRowPresenceDotSurface";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";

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
  /** Optional activity crumbs under presence (beta.7 Viewed / Active). */
  presenceDetail?: string | null;
  avatarUrl?: string | null;
  className?: string;
}>;

const presenceStatusLabel = (
  tone: NonNullable<ConversationRowSurfaceProps["presenceTone"]>,
): string => {
  if (tone === "online") return "ONLINE";
  if (tone === "recent") return "RECENT";
  if (tone === "away") return "AWAY";
  if (tone === "offline") return "OFFLINE";
  return "";
};

export function ConversationRowSurface(props: ConversationRowSurfaceProps) {
  const initial = (props.label.trim()[0] ?? "?").toUpperCase();
  const avatarUrl = (props.avatarUrl ?? "").trim();
  const unread = props.unreadCount ?? 0;
  const density = props.density ?? "default";
  const compact = density === "compact";
  const presenceTone = props.presenceTone ?? null;
  const statusLabel = presenceTone ? presenceStatusLabel(presenceTone) : "";
  const presenceDetail = (props.presenceDetail ?? "").trim();
  const isOnline = presenceTone === "online";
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
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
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
      data-obscur-visual={`v3 ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      className={cn(
        "conversation-row-surface conversation-row-surface--pb8v1 group flex w-full cursor-pointer items-center text-left outline-none transition-colors",
        /* Donor densify — flush list row · pane-rule hairline · selected primary edge */
        "rounded-xl border border-[color-mix(in_oklch,var(--border)_28%,transparent)] bg-transparent",
        "duration-[var(--motion-fast)] motion-reduce:transition-none",
        "hover:bg-[color-mix(in_oklch,var(--primary)_6%,transparent)] focus-visible:bg-[color-mix(in_oklch,var(--primary)_8%,transparent)]",
        props.selected
          && "conversation-row-surface-selected border-[color-mix(in_oklch,var(--primary)_45%,transparent)] bg-[color-mix(in_oklch,var(--primary)_10%,transparent)]",
        compact ? "gap-2.5 px-2.5 py-2" : "gap-3 px-3 py-2.5",
        props.className,
      )}
    >
      <div
        className={cn(
          "relative flex shrink-0 items-center justify-center overflow-hidden rounded-full",
          "bg-gradient-to-br from-zinc-800 to-black font-black text-white shadow-sm",
          "dark:from-zinc-100 dark:to-zinc-300 dark:text-black",
          compact ? "h-9 w-9 text-[11px]" : "h-11 w-11 text-sm",
        )}
        aria-hidden
        data-testid="conversation-row-avatar"
      >
        {avatarUrl ? (
          <img
            src={avatarUrl}
            alt=""
            className="h-full w-full object-cover"
            data-testid="conversation-row-avatar-img"
          />
        ) : (
          initial
        )}
        {presenceTone && presenceTone !== "unknown" ? (
          <ConversationRowPresenceDotSurface tone={presenceTone} />
        ) : null}
      </div>
      <div
        className={cn(
          "flex min-w-0 flex-1 flex-col justify-center",
          compact ? "gap-0.5 py-0" : "gap-0.5 py-0.5",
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
        {statusLabel && !compact ? (
          <div
            className="flex min-w-0 items-center gap-2 text-[10px] font-medium text-zinc-500 dark:text-zinc-400"
            data-testid="conversation-row-presence-line"
          >
            <span className="inline-flex items-center gap-1.5">
              <span
                className={cn(
                  "h-1.5 w-1.5 rounded-full",
                  isOnline ? "bg-emerald-500" : "bg-zinc-400 dark:bg-zinc-600",
                )}
                aria-hidden
              />
              <span
                className={cn(
                  "font-bold uppercase tracking-wider",
                  isOnline ? "text-emerald-500" : "text-zinc-500",
                )}
                data-testid="conversation-row-presence-status"
              >
                {statusLabel}
              </span>
            </span>
            {presenceDetail ? (
              <span className="truncate" data-testid="conversation-row-presence-detail">
                {presenceDetail}
              </span>
            ) : null}
          </div>
        ) : null}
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
