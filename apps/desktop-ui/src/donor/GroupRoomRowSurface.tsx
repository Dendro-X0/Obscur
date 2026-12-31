/**
 * Groups visual-donor Wave 1 / PB8V1 — beta.7 GroupCard list-mode densify.
 * Props only · ≠ Soft L3 invent · ≠ features-path import · ≠ Search rewrite.
 */

import { cn } from "@dweb/ui-kit/cn";
import { GROUPS_VISUAL_DONOR_WAVE1_STAMP } from "../groups-visual-donor-wave1";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";

export type GroupRoomRowSurfaceProps = Readonly<{
  groupId: string;
  label: string;
  secondary: string;
  timeLabel: string;
  stateChips: ReadonlyArray<string>;
  active?: boolean;
  pinned?: boolean;
  muted?: boolean;
  unread?: boolean;
  archived?: boolean;
  hasDraft?: boolean;
  hasNote?: boolean;
  /**
   * Quiet scope chip · pass null to hide (prefer human secondary over inventory "Local").
   * Default historically "Local" — callers should prefer "On device" or omit.
   */
  deviceScopeChip?: string | null;
  disabled?: boolean;
  onOpen: () => void;
  className?: string;
}>;

export function GroupRoomRowSurface(props: GroupRoomRowSurfaceProps) {
  const initial = (props.label.trim()[0] ?? "?").toUpperCase();
  const active = props.active === true;

  return (
    <li
      className={cn(
        "group-room-row group-room-row--gvd1 group-room-row--pb8v1 list-none",
        props.className,
      )}
      data-obscur-visual={`${GROUPS_VISUAL_DONOR_WAVE1_STAMP} ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-groups-visual-donor="wave1"
    >
      <button
        type="button"
        className={cn(
          "group groups-joined-select group-room-row-select group-room-row-surface",
          "flex w-full cursor-pointer items-center justify-between border-b border-black/5 px-3 py-3 text-left transition-colors",
          "hover:bg-black/[0.03] dark:border-white/5 dark:hover:bg-white/[0.03]",
          active && "bg-black/[0.04] dark:bg-white/[0.05]",
        )}
        data-testid="groups-joined-row"
        data-group-id={props.groupId}
        data-active={active ? "true" : "false"}
        data-pinned={props.pinned ? "true" : "false"}
        data-muted={props.muted ? "true" : "false"}
        data-unread={props.unread ? "true" : "false"}
        data-archived={props.archived ? "true" : "false"}
        data-has-draft={props.hasDraft ? "true" : "false"}
        data-has-note={props.hasNote ? "true" : "false"}
        disabled={props.disabled}
        onClick={props.onOpen}
      >
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <span
            className={cn(
              "relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-2xl",
              "border border-black/10 bg-zinc-100 text-sm font-black text-zinc-700 shadow-sm",
              "dark:border-white/10 dark:bg-zinc-800 dark:text-zinc-100",
            )}
            aria-hidden
          >
            {initial}
          </span>

          <span className="min-w-0 flex-1 pr-2">
            <span className="mb-0.5 flex min-w-0 items-center gap-2">
              <strong
                className="truncate text-sm font-bold tracking-tight text-zinc-900 dark:text-zinc-50"
                data-testid="groups-joined-row-label"
              >
                {props.label}
                {active ? " · open" : ""}
              </strong>
              {props.stateChips.length > 0 ? (
                <span className="group-room-pills flex flex-wrap gap-1" data-testid="groups-joined-row-pills">
                  {props.stateChips.map((chip) => (
                    <span
                      key={chip}
                      className="group-room-pill shrink-0 rounded-full border border-zinc-400/25 bg-zinc-500/10 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-zinc-500"
                      data-pill={chip.toLowerCase()}
                    >
                      {chip}
                    </span>
                  ))}
                </span>
              ) : null}
            </span>
            <span
              className="block truncate text-[11px] tracking-[0.04em] text-zinc-500 dark:text-zinc-400"
              data-testid="groups-joined-row-secondary"
            >
              {props.secondary}
            </span>
            <span
              className="mt-0.5 block text-[10px] font-medium text-zinc-400 dark:text-zinc-500"
              data-testid="groups-joined-row-meta-time"
            >
              {props.timeLabel}
            </span>
          </span>
        </div>

        <span className="flex shrink-0 items-center gap-3">
          {props.deviceScopeChip ? (
            <span
              className="hidden items-center rounded-full border border-black/10 bg-zinc-100 px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-zinc-500 sm:inline-flex dark:border-white/10 dark:bg-zinc-800 dark:text-zinc-300"
              data-testid="groups-joined-row-device-chip"
            >
              {props.deviceScopeChip}
            </span>
          ) : null}
          <span
            className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-100 text-zinc-500 shadow-sm transition-all group-hover:bg-emerald-500 group-hover:text-white dark:bg-zinc-800 dark:text-zinc-300"
            aria-hidden
          >
            ›
          </span>
        </span>
      </button>
    </li>
  );
}
