/**
 * U6 — presentational message-search hits list.
 * Props only · ports stay in MessageSearchPanel · ≠ cloud search invent · ≠ Soft L3 invent.
 */

import type { ReactNode } from "react";
import { Button } from "@dweb/ui-kit/button";
import { cn } from "@dweb/ui-kit/cn";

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
}>;

export function MessageSearchHitsList(props: MessageSearchHitsListProps) {
  const prefix = props.testIdPrefix.trim() || "message";
  return (
    <ul
      className={cn("message-search-hits-list", props.className)}
      data-testid={`${prefix}-message-search-list`}
      data-u6-donor="true"
    >
      {props.hits.map((hit) => (
        <li
          key={hit.id}
          data-testid={`${prefix}-message-search-row`}
          data-source={hit.source}
        >
          <span data-testid={`${prefix}-message-search-row-label`}>{hit.label}</span>
          {props.renderActions?.(hit)}
          {props.onOpen ? (
            <Button
              type="button"
              size="sm"
              variant="outline"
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
