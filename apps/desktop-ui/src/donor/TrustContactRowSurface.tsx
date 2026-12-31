/**
 * Trust visual-donor Wave 2 / PB8V1 — NetworkConnectionCard list-mode shell.
 * Donor: v2.0.0-beta.7 network-connection-card (OFFLINE + TRUSTED pills · chevron).
 * Props only · ≠ Soft L3 invent · ≠ features-path import · ≠ shell dump.
 */

import type { ReactNode } from "react";
import { cn } from "@dweb/ui-kit/cn";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";

export type TrustContactRowSurfaceProps = Readonly<{
  peerId: string;
  label: string;
  secondary: string;
  stateLabel: string;
  state: string;
  /** Optional presence pill (ONLINE / OFFLINE) beside trust state. */
  presenceLabel?: string | null;
  presenceOnline?: boolean;
  avatarUrl?: string | null;
  selected?: boolean;
  viewMode?: "list" | "grid";
  onSelect?: () => void;
  onCopySecondary?: () => void;
  primaryAction?: ReactNode;
  overflow?: ReactNode;
  labelForm?: ReactNode;
  className?: string;
}>;

export function TrustContactRowSurface(props: TrustContactRowSurfaceProps) {
  const initial = (props.label.trim()[0] ?? "?").toUpperCase();
  const avatarUrl = (props.avatarUrl ?? "").trim();
  const selected = props.selected === true;
  const presenceLabel = (props.presenceLabel ?? "").trim();
  const presenceOnline = props.presenceOnline === true;
  const grid = props.viewMode === "grid";

  return (
    <li
      className={cn(
        "trust-contact-row trust-contact-row-surface trust-contact-row-surface--pb8v1 list-none",
        grid && "trust-contact-row-surface--grid",
        props.className,
      )}
      data-testid={`trust-edge-${props.peerId}`}
      data-state={props.state}
      data-view={grid ? "grid" : "list"}
      data-trust-visual-donor="wave2"
      data-u5-donor="true"
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-obscur-visual={`tvd2 ${PRE_BETA8_VISUAL_PORT_STAMP}`}
    >
      <div
        className={cn(
          "group w-full cursor-pointer text-left transition-all",
          grid
            ? cn(
              "relative flex flex-col items-center rounded-[1.5rem] border border-border/70 bg-card/65 px-5 py-6 backdrop-blur-xl",
              "hover:-translate-y-0.5 hover:border-emerald-500/35 hover:shadow-xl",
              selected && "border-emerald-500/40 bg-card/80",
            )
            : cn(
              "flex items-center justify-between rounded-xl border border-transparent px-3 py-3",
              "hover:border-border/70 hover:bg-card/70",
              selected && "border-border/70 bg-card/70",
            ),
        )}
        data-testid="trust-edge-main"
        role={props.onSelect ? "button" : undefined}
        tabIndex={props.onSelect ? 0 : undefined}
        onClick={props.onSelect}
        onKeyDown={(event) => {
          if (!props.onSelect) {
            return;
          }
          if (event.key !== "Enter" && event.key !== " ") {
            return;
          }
          event.preventDefault();
          props.onSelect();
        }}
      >
        <div className={cn(
          grid ? "mb-4 flex flex-col items-center" : "flex min-w-0 flex-1 items-center gap-4",
        )}>
          <div
            className={cn(
              "relative flex shrink-0 items-center justify-center overflow-hidden rounded-full",
              "border border-border bg-muted font-black text-zinc-700 shadow-sm dark:text-zinc-100",
              grid ? "mb-3 h-16 w-16 text-base ring-4 ring-background" : "h-12 w-12 text-sm",
            )}
            aria-hidden
            data-testid="trust-contact-avatar"
          >
            {avatarUrl ? (
              <img
                src={avatarUrl}
                alt=""
                className="h-full w-full object-cover"
                data-testid="trust-contact-avatar-img"
              />
            ) : (
              initial
            )}
            <div
              className={cn(
                "absolute rounded-full border-2 border-background",
                grid
                  ? " -bottom-1 -right-1 h-4 w-4 border-[3px]"
                  : " -bottom-0.5 -right-0.5 h-3.5 w-3.5",
                presenceOnline ? "bg-emerald-500" : "bg-zinc-400 dark:bg-zinc-600",
              )}
              data-testid="trust-contact-presence-dot"
            />
          </div>

          <div className={cn(
            "min-w-0",
            grid ? "w-full space-y-1 text-center" : "flex-1 pr-2",
          )}>
            <div className={cn(
              "mb-0.5 flex min-w-0 items-center gap-2",
              grid && "justify-center",
            )}>
              <strong
                className={cn(
                  "truncate font-bold tracking-tight text-foreground",
                  grid ? "max-w-[9rem] text-base" : "text-sm",
                )}
                data-testid={`trust-edge-label-${props.peerId}`}
              >
                {props.label}
              </strong>
              {props.state === "trusted" ? (
                <span
                  className="inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center text-emerald-500"
                  aria-hidden
                  data-testid="trust-edge-shield"
                  title="Trusted"
                >
                  ✓
                </span>
              ) : null}
            </div>
            <p
              className={cn(
                "block w-full truncate tracking-[0.08em] text-muted-foreground",
                grid ? "px-2 text-[10px]" : "text-left text-[10px] sm:text-[11px]",
              )}
              data-testid={`trust-copy-${props.peerId}`}
            >
              {props.secondary}
            </p>
          </div>
        </div>

        <div
          className={cn(
            "flex shrink-0 items-center",
            grid
              ? "w-full justify-center gap-2 border-t border-border/20 pt-3"
              : "gap-2 sm:gap-4",
          )}
          onClick={(event) => event.stopPropagation()}
          onKeyDown={(event) => event.stopPropagation()}
        >
          {presenceLabel ? (
            <span
              className={cn(
                "rounded-md border px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest",
                grid ? "inline-block rounded-full px-3 py-1 text-[9px]" : "hidden sm:inline-block",
                presenceOnline
                  ? "border-emerald-300/50 bg-emerald-500 text-emerald-50"
                  : "border-zinc-300/50 bg-zinc-500 text-zinc-100 dark:border-zinc-500/50 dark:bg-zinc-700 dark:text-zinc-200",
              )}
              data-testid="trust-edge-presence"
            >
              {presenceLabel}
            </span>
          ) : null}
          <span
            className={cn(
              "trust-contact-state-pill shrink-0 border font-bold uppercase tracking-widest",
              grid
                ? "inline-block rounded-full px-3 py-1 text-[9px]"
                : "hidden rounded-md px-2 py-0.5 text-[10px] sm:inline-block",
              props.state === "trusted"
                && "border-emerald-500/20 bg-emerald-500/10 text-emerald-500",
              props.state === "pending"
                && "border-amber-500/25 bg-amber-500/10 text-amber-600 dark:text-amber-300",
              props.state === "muted"
                && "border-zinc-400/25 bg-zinc-500/10 text-zinc-500",
              props.state === "blocked"
                && "border-rose-500/25 bg-rose-500/10 text-rose-500",
            )}
            data-testid="trust-edge-state"
            data-state={props.state}
          >
            {props.stateLabel}
          </span>
          {props.primaryAction}
          {props.overflow ? (
            <div className={cn(
              "trust-edge-actions trust-contact-actions transition-opacity",
              grid ? "absolute right-3 top-3 opacity-0 group-hover:opacity-100" : "opacity-70 group-hover:opacity-100",
            )}>
              {props.overflow}
            </div>
          ) : null}
          {!grid ? (
            <button
              type="button"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-muted-foreground shadow-sm transition-all group-hover:bg-emerald-500 group-hover:text-white"
              data-testid={`trust-open-profile-${props.peerId}`}
              aria-label={`Open Connection Profile for ${props.label}`}
              onClick={props.onSelect}
            >
              <span className="text-sm leading-none" aria-hidden>›</span>
            </button>
          ) : null}
        </div>
      </div>
      {props.labelForm ? (
        <div className={cn(
          "trust-contact-label-slot px-3 pb-3",
          grid ? "pt-1" : "pl-[4.25rem]",
        )}>{props.labelForm}</div>
      ) : null}
    </li>
  );
}
