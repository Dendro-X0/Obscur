/**
 * PB8V1 / donor densify — in-thread history search pill (beta.7 hover chrome).
 * Props only · ≠ Soft L3 invent · ≠ cloud search invent · ≠ search Pass.
 */

import type { FormEvent, ReactNode } from "react";
import { cn } from "@dweb/ui-kit/cn";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";

export type ThreadHistorySearchHit = Readonly<{
  id: string;
  label: string;
  kind?: "text" | "media" | string | null;
}>;

export type ThreadHistorySearchSurfaceProps = Readonly<{
  query: string;
  onQueryChange: (next: string) => void;
  hits: ReadonlyArray<ThreadHistorySearchHit>;
  onOpenHit?: (id: string) => void;
  busy?: boolean;
  /** Keep chrome visible while open / focused (parent hover still owns reveal). */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  placeholder?: string;
  emptyLabel?: string;
  className?: string;
}>;

const IconSearch = (): ReactNode => (
  <svg viewBox="0 0 24 24" className="thread-history-search-icon" aria-hidden="true">
    <circle
      cx="11"
      cy="11"
      r="7"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
    />
    <path
      d="M20 20l-3.5-3.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
    />
  </svg>
);

export function ThreadHistorySearchSurface(props: ThreadHistorySearchSurfaceProps) {
  const open = props.open === true;
  const busy = props.busy === true;
  const placeholder = (props.placeholder ?? "Search Messages").trim() || "Search Messages";
  const emptyLabel = (props.emptyLabel ?? "No matching messages").trim() || "No matching messages";
  const query = props.query;
  const showHits = open && query.trim().length > 0;

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    props.onOpenChange?.(true);
  };

  return (
    <div
      className={cn(
        "thread-history-search-surface thread-history-search-surface--pb8v1",
        open && "thread-history-search-surface--open",
        props.className,
      )}
      data-testid="thread-history-search"
      data-open={open ? "true" : "false"}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-obscur-visual={PRE_BETA8_VISUAL_PORT_STAMP}
    >
      <form
        className="thread-history-search-pill"
        data-testid="thread-history-search-pill"
        onSubmit={onSubmit}
      >
        <span className="thread-history-search-icon-wrap" aria-hidden>
          <IconSearch />
        </span>
        <input
          type="search"
          className="thread-history-search-input"
          data-testid="thread-history-search-input"
          value={query}
          placeholder={placeholder}
          spellCheck={false}
          disabled={busy}
          aria-label={placeholder}
          onChange={(event) => {
            props.onQueryChange(event.target.value);
            props.onOpenChange?.(true);
          }}
          onFocus={() => {
            props.onOpenChange?.(true);
          }}
        />
        {busy ? (
          <span
            className="thread-history-search-busy"
            data-testid="thread-history-search-busy"
            aria-hidden
          >
            …
          </span>
        ) : null}
      </form>
      {showHits ? (
        <div
          className="thread-history-search-hits"
          data-testid="thread-history-search-hits"
          role="listbox"
          aria-label="Message search results"
        >
          {props.hits.length === 0 ? (
            <p
              className="thread-history-search-empty"
              data-testid="thread-history-search-empty"
            >
              {emptyLabel}
            </p>
          ) : (
            props.hits.map((hit) => (
              <button
                key={hit.id}
                type="button"
                role="option"
                className="thread-history-search-hit"
                data-testid="thread-history-search-hit"
                data-hit-id={hit.id}
                data-hit-kind={hit.kind ?? undefined}
                onClick={() => {
                  props.onOpenHit?.(hit.id);
                }}
              >
                {hit.kind === "media" ? (
                  <span
                    className="thread-history-search-hit-kind"
                    data-testid="thread-history-search-hit-kind"
                  >
                    Media
                  </span>
                ) : null}
                <span className="thread-history-search-hit-label">{hit.label}</span>
              </button>
            ))
          )}
        </div>
      ) : null}
    </div>
  );
}
