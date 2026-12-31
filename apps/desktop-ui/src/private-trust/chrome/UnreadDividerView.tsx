/**
 * U5 / U7 / U14 / U108 — presentational unread divider in the message thread.
 * ≠ Soft L3 invent · ≠ Continuity invent · ≠ push invent · ≠ Tor Verified.
 * U108 L-BATCH unread-divider cues · ≠ unread sync Pass.
 */

import { cn } from "@dweb/ui-kit/cn";
import { UnreadDividerLabelCueView } from "./UnreadDividerLabelCueView";
import { UnreadDividerPresentCueView } from "./UnreadDividerPresentCueView";
import { UnreadDividerStickyCueView } from "./UnreadDividerStickyCueView";
import { UnreadDividerTargetCueView } from "./UnreadDividerTargetCueView";
import { UnreadDividerVisibleCueView } from "./UnreadDividerVisibleCueView";
import { formatUnreadDividerLabelCueLabel } from "./format-unread-divider-label-cue-label";
import { formatUnreadDividerPresentCueLabel } from "./format-unread-divider-present-cue-label";
import { formatUnreadDividerStickyCueLabel } from "./format-unread-divider-sticky-cue-label";
import { formatUnreadDividerTargetCueLabel } from "./format-unread-divider-target-cue-label";
import { formatUnreadDividerVisibleCueLabel } from "./format-unread-divider-visible-cue-label";

export type UnreadDividerViewProps = Readonly<{
  label?: string;
  /** U7 — first unread message id for jump-target scroll. */
  messageId?: string;
  /** U14 — stick near top of thread scroller while scrolling. */
  sticky?: boolean;
}>;

export function UnreadDividerView(props: UnreadDividerViewProps = {}) {
  const label = (props.label ?? "New messages").trim() || "New messages";
  const messageId = props.messageId?.trim() || undefined;
  const sticky = props.sticky === true;
  const propsLabel = props.label?.trim() || "";
  return (
    <>
      <UnreadDividerPresentCueView
        label={formatUnreadDividerPresentCueLabel(label)}
      />
      <UnreadDividerLabelCueView
        label={formatUnreadDividerLabelCueLabel(propsLabel)}
      />
      <UnreadDividerTargetCueView
        label={formatUnreadDividerTargetCueLabel(messageId)}
      />
      <UnreadDividerStickyCueView
        label={formatUnreadDividerStickyCueLabel(sticky)}
      />
      <UnreadDividerVisibleCueView
        label={formatUnreadDividerVisibleCueLabel(label)}
      />
      <div
        className={cn(
          "pt-thread-unread-divider",
          sticky ? "pt-thread-unread-divider-sticky" : null,
        )}
        data-testid="thread-unread-divider"
        data-unread-message-id={messageId}
        data-sticky={sticky ? "true" : "false"}
        role="separator"
        aria-label={label}
      >
        <span className="pt-thread-unread-divider-label">{label}</span>
      </div>
    </>
  );
}
