/**
 * U32 / U84 — presentational conversation-list active-scope summary.
 * ≠ Soft L3 invent · ≠ mute sync Pass · ≠ Tor Verified · ≠ MainShell.
 * U84 L-BATCH filtered + clear cues · ≠ sync Pass.
 */

import { Button } from "@dweb/ui-kit/button";
import { ConversationListActiveScopeCueView } from "./ConversationListActiveScopeCueView";
import { ConversationListClearScopeCueView } from "./ConversationListClearScopeCueView";
import { formatConversationListActiveScopeCueLabel } from "./format-conversation-list-active-scope-cue-label";
import { formatConversationListClearScopeCueLabel } from "./format-conversation-list-clear-scope-cue-label";

export type ConversationListActiveScopeSummaryViewProps = Readonly<{
  summary: string;
  onClear?: () => void;
  clearBusy?: boolean;
}>;

export function ConversationListActiveScopeSummaryView(
  props: ConversationListActiveScopeSummaryViewProps,
) {
  const summary = props.summary.trim();
  if (!summary) {
    return null;
  }
  return (
    <div
      className="pt-conversation-list-active-scope-summary flex items-center justify-between gap-2 text-[11px] text-zinc-600 dark:text-zinc-300"
      data-testid="conversation-list-active-scope-summary"
      role="status"
    >
      <ConversationListActiveScopeCueView
        label={formatConversationListActiveScopeCueLabel(summary)}
      />
      <ConversationListClearScopeCueView
        label={formatConversationListClearScopeCueLabel(Boolean(props.onClear))}
      />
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
