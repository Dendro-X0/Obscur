/**
 * U12 / PB8V1 — presentational conversation-list active-scope summary.
 * Props only · ≠ Soft L3 invent · ≠ mute sync Pass · ≠ Search rewrite.
 */

import { Button } from "@dweb/ui-kit/button";
import { cn } from "@dweb/ui-kit/cn";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";

export type ConversationListActiveScopeSummarySurfaceProps = Readonly<{
  summary: string;
  onClear?: () => void;
  clearBusy?: boolean;
}>;

export function ConversationListActiveScopeSummarySurface(
  props: ConversationListActiveScopeSummarySurfaceProps,
) {
  const summary = props.summary.trim();
  if (!summary) {
    return null;
  }
  return (
    <div
      className={cn(
        "pt-conversation-list-active-scope-summary conversation-list-active-scope-summary-surface conversation-list-active-scope-summary-surface--pb8v1",
        "flex items-center justify-between gap-2 rounded-xl border border-border/50 bg-muted/30 px-2.5 py-1.5 text-[11px] text-muted-foreground",
      )}
      data-testid="conversation-list-active-scope-summary"
      data-u12-donor="true"
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      role="status"
    >
      <span
        className="pt-conversation-list-active-scope-summary-label font-medium"
        data-testid="conversation-list-active-scope-summary-label"
      >
        {summary}
      </span>
      {props.onClear ? (
        <Button
          type="button"
          size="sm"
          variant="outline"
          className="h-7 rounded-full px-2.5 text-[10px] font-bold"
          data-testid="conversation-list-active-scope-clear"
          disabled={props.clearBusy === true}
          onClick={() => {
            props.onClear?.();
          }}
        >
          Clear filters
        </Button>
      ) : null}
    </div>
  );
}
