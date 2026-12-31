/**
 * Trust visual-donor Wave 2 — Network dashboard directory chrome.
 * Cue: network-dashboard search + category chips + full-bleed list.
 * Props only · ≠ Soft L3 invent · ≠ features-path import · ≠ shell dump.
 */

import type { ReactNode } from "react";
import { cn } from "@dweb/ui-kit/cn";
import { Input } from "@dweb/ui-kit/input";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";

export type TrustDirectoryScope = Readonly<{
  id: string;
  label: string;
  count: number;
}>;

export type TrustDirectoryChromeSurfaceProps = Readonly<{
  title: string;
  honesty: string;
  summary: string;
  toolbar: ReactNode;
  scopes: ReadonlyArray<TrustDirectoryScope>;
  activeScopeId: string;
  onScopeChange: (id: string) => void;
  searchValue: string;
  onSearchChange: (value: string) => void;
  searchPlaceholder?: string;
  searchDisabled?: boolean;
  searchClear?: ReactNode;
  selfChip?: ReactNode;
  children: ReactNode;
  className?: string;
}>;

export function TrustDirectoryChromeSurface(props: TrustDirectoryChromeSurfaceProps) {
  return (
    <div
      className={cn(
        "trust-directory-chrome-surface trust-directory-chrome-surface--pb8v1 flex h-full min-h-[min(72vh,44rem)] w-full min-w-0 flex-col gap-3",
        props.className,
      )}
      data-testid="trust-directory-chrome"
      data-trust-visual-donor="wave2"
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-obscur-visual={PRE_BETA8_VISUAL_PORT_STAMP}
    >
      <header
        className="flex flex-wrap items-start justify-between gap-3 px-0.5"
        data-testid="trust-product-header"
      >
        <div className="min-w-0 flex-1">
          <h2
            className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50"
            data-testid="trust-product-header-title"
          >
            {props.title}
          </h2>
          <p
            className="mt-1 max-w-xl text-sm text-zinc-500 dark:text-zinc-400"
            data-testid="trust-product-header-honesty"
          >
            {props.honesty}
          </p>
          <p
            className="mt-1 text-xs font-medium text-zinc-500 dark:text-zinc-400"
            data-testid="trust-summary-strip-line"
          >
            {props.summary}
          </p>
        </div>
        <div className="trust-toolbar flex flex-wrap items-center gap-2">
          {props.toolbar}
        </div>
      </header>

      <nav
        className="trust-scope-nav flex flex-wrap gap-2 border-b border-black/5 pb-2 dark:border-white/5"
        data-testid="trust-scope-nav"
        aria-label="Trust sections"
      >
        {props.scopes.map((scope) => {
          const active = props.activeScopeId === scope.id;
          return (
            <button
              key={scope.id}
              type="button"
              role="tab"
              aria-selected={active}
              data-active={active ? "true" : "false"}
              data-testid={`trust-scope-${scope.id}`}
              className={cn(
                "trust-scope-tab inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold transition-colors",
                active
                  ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                  : "text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-50",
              )}
              onClick={() => props.onScopeChange(scope.id)}
            >
              <span>{scope.label}</span>
              <span className="trust-scope-count text-xs opacity-80">{scope.count}</span>
            </button>
          );
        })}
      </nav>

      <div className="trust-search-bar flex flex-wrap items-center gap-2">
        <Input
          id="trust-edges-filter"
          data-testid="trust-edges-filter"
          value={props.searchValue}
          onChange={(event) => props.onSearchChange(event.target.value)}
          placeholder={props.searchPlaceholder ?? "Search name or key…"}
          disabled={props.searchDisabled}
          spellCheck={false}
          className="min-w-0 flex-1"
        />
        {props.searchClear}
      </div>

      {props.selfChip ? (
        <div className="opacity-80">{props.selfChip}</div>
      ) : null}

      <div
        className="trust-directory-list min-h-0 flex-1 overflow-auto rounded-[20px] border border-black/5 bg-white/50 p-1.5 backdrop-blur-sm dark:border-white/5 dark:bg-zinc-950/40"
        data-testid="trust-directory-list"
      >
        {props.children}
      </div>
    </div>
  );
}
