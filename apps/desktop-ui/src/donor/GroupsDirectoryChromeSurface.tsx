/**
 * Groups visual-donor Wave 2 — Network/Trust directory chrome family.
 * Cue: TrustDirectoryChromeSurface · denser toolbar/scopes/search/list.
 * Props only · ≠ Soft L3 invent · ≠ features-path import · ≠ shell dump.
 */

import type { ReactNode } from "react";
import { cn } from "@dweb/ui-kit/cn";
import { Input } from "@dweb/ui-kit/input";
import { GROUPS_VISUAL_DONOR_WAVE2_STAMP } from "../groups-visual-donor-wave2";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";

export type GroupsDirectoryChromeSurfaceProps = Readonly<{
  title?: string | null;
  honesty?: string | null;
  summary: string;
  toolbar: ReactNode;
  scopes: ReactNode;
  searchValue: string;
  onSearchChange: (value: string) => void;
  searchPlaceholder?: string;
  searchDisabled?: boolean;
  searchClear?: ReactNode;
  searchId?: string;
  labMeta?: ReactNode;
  children: ReactNode;
  className?: string;
  compact?: boolean;
}>;

export function GroupsDirectoryChromeSurface(props: GroupsDirectoryChromeSurfaceProps) {
  const compact = props.compact === true;
  const showHeader = !compact && Boolean(props.title?.trim());

  return (
    <div
      className={cn(
        "groups-directory-chrome-surface groups-directory-chrome-surface--pb8v1 flex h-full min-h-[min(56vh,36rem)] w-full min-w-0 flex-col gap-3",
        props.className,
      )}
      data-testid="groups-directory-chrome"
      data-groups-visual-donor="wave2"
      data-obscur-visual={`${GROUPS_VISUAL_DONOR_WAVE2_STAMP} ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-compact={compact ? "true" : "false"}
    >
      {showHeader ? (
        <header
          className="flex flex-wrap items-start justify-between gap-3 px-0.5"
          data-testid="groups-directory-chrome-header"
        >
          <div className="min-w-0 flex-1">
            <h2
              className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50"
              data-testid="groups-product-header-title"
            >
              {props.title}
            </h2>
            {props.honesty?.trim() ? (
              <p
                className="mt-1 max-w-xl text-sm text-zinc-500 dark:text-zinc-400"
                data-testid="groups-product-header-honesty"
              >
                {props.honesty}
              </p>
            ) : null}
            <p
              className="mt-1 text-xs font-medium text-zinc-500 dark:text-zinc-400"
              data-testid="groups-summary-strip-line"
            >
              {props.summary}
            </p>
          </div>
          <div className="groups-product-toolbar flex flex-wrap items-center gap-2">
            {props.toolbar}
          </div>
        </header>
      ) : (
        <div className="groups-product-toolbar flex flex-wrap items-center gap-2">
          {props.toolbar}
        </div>
      )}

      {!showHeader ? (
        <p
          className="text-xs font-medium text-zinc-500 dark:text-zinc-400"
          data-testid="groups-summary-strip-line"
        >
          {props.summary}
        </p>
      ) : null}

      {props.scopes}

      <div className="groups-search-bar flex flex-wrap items-center gap-2">
        <Input
          id={props.searchId ?? "groups-joined-filter"}
          data-testid="groups-joined-filter"
          value={props.searchValue}
          onChange={(event) => props.onSearchChange(event.target.value)}
          placeholder={props.searchPlaceholder ?? "Search rooms…"}
          disabled={props.searchDisabled}
          spellCheck={false}
          className="min-w-0 flex-1"
        />
        {props.searchClear}
      </div>
      <span className="sr-only" data-testid="groups-joined-filter-placeholder">
        Name · id · kind…
      </span>
      <span className="sr-only" data-testid="groups-joined-filter-label">
        Filter rooms
      </span>

      {props.labMeta}

      <div
        className="groups-directory-list groups-joined-list--gvd1 min-h-0 flex-1 overflow-auto rounded-[20px] border border-black/5 bg-white/50 p-1.5 backdrop-blur-sm dark:border-white/5 dark:bg-zinc-950/40"
        data-testid="groups-directory-list"
        data-groups-visual-donor="wave2"
      >
        {props.children}
      </div>
    </div>
  );
}
