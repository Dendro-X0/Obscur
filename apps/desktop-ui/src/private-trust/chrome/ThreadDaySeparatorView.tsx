/**
 * U5 / U13 / U111 — presentational day separator in the message thread.
 * ≠ Soft L3 invent · ≠ Continuity invent · ≠ Tor Verified · ≠ multiparty sync Pass.
 * U111 L-BATCH thread-day-separator cues · ≠ clock sync Pass.
 */

import { cn } from "@dweb/ui-kit/cn";
import { ThreadDaySeparatorDayCueView } from "./ThreadDaySeparatorDayCueView";
import { ThreadDaySeparatorLabelCueView } from "./ThreadDaySeparatorLabelCueView";
import { ThreadDaySeparatorPresentCueView } from "./ThreadDaySeparatorPresentCueView";
import { ThreadDaySeparatorStickyCueView } from "./ThreadDaySeparatorStickyCueView";
import { ThreadDaySeparatorVisibleCueView } from "./ThreadDaySeparatorVisibleCueView";
import { formatThreadDaySeparatorDayCueLabel } from "./format-thread-day-separator-day-cue-label";
import { formatThreadDaySeparatorLabelCueLabel } from "./format-thread-day-separator-label-cue-label";
import { formatThreadDaySeparatorPresentCueLabel } from "./format-thread-day-separator-present-cue-label";
import { formatThreadDaySeparatorStickyCueLabel } from "./format-thread-day-separator-sticky-cue-label";
import { formatThreadDaySeparatorVisibleCueLabel } from "./format-thread-day-separator-visible-cue-label";

export type ThreadDaySeparatorViewProps = Readonly<{
  label: string;
  /** U13 — stick to top of thread scroller while scrolling. */
  sticky?: boolean;
}>;

export function ThreadDaySeparatorView(props: ThreadDaySeparatorViewProps) {
  const label = props.label.trim();
  if (!label) {
    return null;
  }
  const sticky = props.sticky === true;
  return (
    <>
      <ThreadDaySeparatorPresentCueView
        label={formatThreadDaySeparatorPresentCueLabel(label)}
      />
      <ThreadDaySeparatorLabelCueView
        label={formatThreadDaySeparatorLabelCueLabel(label)}
      />
      <ThreadDaySeparatorStickyCueView
        label={formatThreadDaySeparatorStickyCueLabel(sticky)}
      />
      <ThreadDaySeparatorVisibleCueView
        label={formatThreadDaySeparatorVisibleCueLabel(label)}
      />
      <ThreadDaySeparatorDayCueView
        label={formatThreadDaySeparatorDayCueLabel(label)}
      />
      <div
        className={cn(
          "pt-thread-day-separator",
          sticky ? "pt-thread-day-separator-sticky" : null,
        )}
        data-testid="thread-day-separator"
        data-sticky={sticky ? "true" : "false"}
        role="separator"
        aria-label={label}
      >
        <span className="pt-thread-day-separator-label muted">{label}</span>
      </div>
    </>
  );
}
