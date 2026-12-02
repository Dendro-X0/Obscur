/**
 * U12 — presentational conversation-list active-scope summary.
 * Props only · ≠ Soft L3 invent · ≠ mute sync Pass · ≠ Tor Verified.
 */

import { Button } from "@dweb/ui-kit/button";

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
      className="pt-conversation-list-active-scope-summary conversation-list-active-scope-summary-surface flex items-center justify-between gap-2 text-[11px] text-zinc-600 dark:text-zinc-300"
      data-testid="conversation-list-active-scope-summary"
      data-u12-donor="true"
      role="status"
    >
      <span
        className="pt-conversation-list-active-scope-summary-label"
        data-testid="conversation-list-active-scope-summary-label"
      >
        {summary}
      </span>
      {props.onClear ? (
        <Button
          type="button"
          size="sm"
          variant="outline"
          className="h-7 px-2 text-[10px]"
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
