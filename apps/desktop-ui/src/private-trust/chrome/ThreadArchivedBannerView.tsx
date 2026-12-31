/**
 * U30 / U87 — presentational thread archived banner.
 * ≠ Soft L3 invent · ≠ archive sync Pass · ≠ Tor Verified · ≠ MainShell.
 * U87 L-BATCH archived-banner cues · ≠ archive sync Pass.
 */

import { Button } from "@dweb/ui-kit/button";
import { formatThreadArchivedBannerCueLabel } from "./format-thread-archived-banner-cue-label";
import { formatThreadArchivedBusyCueLabel } from "./format-thread-archived-busy-cue-label";
import { formatThreadArchivedLabelCueLabel } from "./format-thread-archived-label-cue-label";
import { formatThreadArchivedPresentCueLabel } from "./format-thread-archived-present-cue-label";
import { formatThreadArchivedUnarchiveCueLabel } from "./format-thread-archived-unarchive-cue-label";
import { ThreadArchivedBannerCueView } from "./ThreadArchivedBannerCueView";
import { ThreadArchivedBusyCueView } from "./ThreadArchivedBusyCueView";
import { ThreadArchivedLabelCueView } from "./ThreadArchivedLabelCueView";
import { ThreadArchivedPresentCueView } from "./ThreadArchivedPresentCueView";
import { ThreadArchivedUnarchiveCueView } from "./ThreadArchivedUnarchiveCueView";

export type ThreadArchivedBannerViewProps = Readonly<{
  label: string;
  onUnarchive?: () => void;
  unarchiveBusy?: boolean;
}>;

export function ThreadArchivedBannerView(props: ThreadArchivedBannerViewProps) {
  const label = props.label.trim();
  if (!label) {
    return null;
  }
  return (
    <div
      className="pt-thread-archived-banner flex items-center justify-between gap-2 px-3 py-1.5 text-[11px] text-zinc-600 dark:text-zinc-300"
      data-testid="thread-archived-banner"
      role="status"
    >
      <ThreadArchivedPresentCueView
        label={formatThreadArchivedPresentCueLabel(true)}
      />
      <ThreadArchivedLabelCueView label={formatThreadArchivedLabelCueLabel(label)} />
      <ThreadArchivedUnarchiveCueView
        label={formatThreadArchivedUnarchiveCueLabel(Boolean(props.onUnarchive))}
      />
      <ThreadArchivedBusyCueView
        label={formatThreadArchivedBusyCueLabel(props.unarchiveBusy === true)}
      />
      <ThreadArchivedBannerCueView label={formatThreadArchivedBannerCueLabel(true)} />
      <span
        className="pt-thread-archived-banner-label"
        data-testid="thread-archived-banner-label"
      >
        {label}
      </span>
      {props.onUnarchive ? (
        <Button
          type="button"
          size="sm"
          variant="outline"
          className="h-7 px-2 text-[10px]"
          data-testid="thread-archived-banner-unarchive"
          disabled={props.unarchiveBusy === true}
          onClick={() => {
            props.onUnarchive?.();
          }}
        >
          Unarchive
        </Button>
      ) : null}
    </div>
  );
}
