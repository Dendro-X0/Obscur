/**
 * U29 / U86 — presentational thread pinned banner.
 * ≠ Soft L3 invent · ≠ pin sync Pass · ≠ Tor Verified · ≠ MainShell.
 * U86 L-BATCH pinned-banner cues · ≠ pin sync Pass.
 */

import { Button } from "@dweb/ui-kit/button";
import { formatThreadPinnedBannerCueLabel } from "./format-thread-pinned-banner-cue-label";
import { formatThreadPinnedBusyCueLabel } from "./format-thread-pinned-busy-cue-label";
import { formatThreadPinnedLabelCueLabel } from "./format-thread-pinned-label-cue-label";
import { formatThreadPinnedPresentCueLabel } from "./format-thread-pinned-present-cue-label";
import { formatThreadPinnedUnpinCueLabel } from "./format-thread-pinned-unpin-cue-label";
import { ThreadPinnedBannerCueView } from "./ThreadPinnedBannerCueView";
import { ThreadPinnedBusyCueView } from "./ThreadPinnedBusyCueView";
import { ThreadPinnedLabelCueView } from "./ThreadPinnedLabelCueView";
import { ThreadPinnedPresentCueView } from "./ThreadPinnedPresentCueView";
import { ThreadPinnedUnpinCueView } from "./ThreadPinnedUnpinCueView";

export type ThreadPinnedBannerViewProps = Readonly<{
  label: string;
  onUnpin?: () => void;
  unpinBusy?: boolean;
}>;

export function ThreadPinnedBannerView(props: ThreadPinnedBannerViewProps) {
  const label = props.label.trim();
  if (!label) {
    return null;
  }
  return (
    <div
      className="pt-thread-pinned-banner flex items-center justify-between gap-2 px-3 py-1.5 text-[11px] text-zinc-600 dark:text-zinc-300"
      data-testid="thread-pinned-banner"
      role="status"
    >
      <ThreadPinnedPresentCueView label={formatThreadPinnedPresentCueLabel(true)} />
      <ThreadPinnedLabelCueView label={formatThreadPinnedLabelCueLabel(label)} />
      <ThreadPinnedUnpinCueView
        label={formatThreadPinnedUnpinCueLabel(Boolean(props.onUnpin))}
      />
      <ThreadPinnedBusyCueView
        label={formatThreadPinnedBusyCueLabel(props.unpinBusy === true)}
      />
      <ThreadPinnedBannerCueView label={formatThreadPinnedBannerCueLabel(true)} />
      <span className="pt-thread-pinned-banner-label" data-testid="thread-pinned-banner-label">
        {label}
      </span>
      {props.onUnpin ? (
        <Button
          type="button"
          size="sm"
          variant="outline"
          className="h-7 px-2 text-[10px]"
          data-testid="thread-pinned-banner-unpin"
          disabled={props.unpinBusy === true}
          onClick={() => {
            props.onUnpin?.();
          }}
        >
          Unpin
        </Button>
      ) : null}
    </div>
  );
}
