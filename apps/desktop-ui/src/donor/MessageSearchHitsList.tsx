/**
 * U6 / SJ1 / T13 / Wave 13 — presentational message-search hits list.
 * Props only · ports stay in MessageSearchPanel · semantic dense rows ·
 * pb8v1 densify · ≠ cloud search invent · ≠ Soft L3 invent · ≠ MainShell.
 */

import type { ReactNode } from "react";
import { Button } from "@dweb/ui-kit/button";
import { EmptyState } from "@dweb/ui-kit/empty-state";
import { cn } from "@dweb/ui-kit/cn";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import { SEARCH_JUMP_POLISH_WAVE1_STAMP } from "../search-jump-polish-wave1";

export type MessageSearchHitRow = Readonly<{
  id: string;
  label: string;
  source?: string;
}>;

export type MessageSearchHitsListProps = Readonly<{
  hits: ReadonlyArray<MessageSearchHitRow>;
  testIdPrefix: string;
  onOpen?: (id: string) => void;
  /** Optional per-row chrome (e.g. remaster copy theater) · parent owns testids. */
  renderActions?: (hit: MessageSearchHitRow) => ReactNode;
  className?: string;
  /** When true and hits empty after a search, show EmptyState instead of bare list. */
  showEmpty?: boolean;
  emptyTitle?: string;
  emptyDescription?: string;
}>;

export function MessageSearchHitsList(props: MessageSearchHitsListProps) {
  const prefix = props.testIdPrefix.trim() || "message";
  if (props.showEmpty === true && props.hits.length === 0) {
    return (
      <div
        className={cn(
          `message-search-hits-empty message-search-hits-empty--${SEARCH_JUMP_POLISH_WAVE1_STAMP}`,
          `message-search-hits-empty--${PRE_BETA8_VISUAL_PORT_STAMP}`,
          props.className,
        )}
        data-testid={`${prefix}-message-search-empty`}
        data-obscur-visual={`${SEARCH_JUMP_POLISH_WAVE1_STAMP} ${PRE_BETA8_VISUAL_PORT_STAMP}`}
        data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      >
        <EmptyState
          type="search"
          title={props.emptyTitle ?? "No matches"}
          description={props.emptyDescription ?? "Nothing on this device matches that query."}
          className="min-h-[10rem] p-3 sm:p-4"
        />
      </div>
    );
  }
  return (
    <ul
      className={cn(
        "message-search-hits-list",
        `message-search-hits-list--${SEARCH_JUMP_POLISH_WAVE1_STAMP}`,
        `message-search-hits-list--${PRE_BETA8_VISUAL_PORT_STAMP}`,
        `message-search--${PRE_BETA8_VISUAL_PORT_STAMP}`,
        props.className,
      )}
      data-testid={`${prefix}-message-search-list`}
      data-u6-donor="true"
      data-obscur-visual={`${SEARCH_JUMP_POLISH_WAVE1_STAMP} ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
    >
      {props.hits.map((hit) => (
        <li
          key={hit.id}
          className={cn(
            "message-search-hits-row",
            `message-search-hits-row--${SEARCH_JUMP_POLISH_WAVE1_STAMP}`,
            `message-search-hits-row--${PRE_BETA8_VISUAL_PORT_STAMP}`,
          )}
          data-testid={`${prefix}-message-search-row`}
          data-source={hit.source}
        >
          <span
            className="message-search-hits-row-label text-sm text-foreground"
            data-testid={`${prefix}-message-search-row-label`}
          >
            {hit.label}
          </span>
          {props.renderActions?.(hit)}
          {props.onOpen ? (
            <Button
              type="button"
              size="sm"
              variant="outline"
              className="border-border shrink-0"
              data-testid={`${prefix}-message-search-open`}
              onClick={() => props.onOpen?.(hit.id)}
            >
              Open
            </Button>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
