/**
 * U27 / U88 — presentational thread muted banner.
 * ≠ Soft L3 invent · ≠ mute sync Pass · ≠ Tor Verified · ≠ MainShell.
 * U88 L-BATCH muted-banner cues · ≠ mute sync Pass · ≠ push invent.
 */

import { Button } from "@dweb/ui-kit/button";
import { formatThreadMutedBannerCueLabel } from "./format-thread-muted-banner-cue-label";
import { formatThreadMutedBusyCueLabel } from "./format-thread-muted-busy-cue-label";
import { formatThreadMutedLabelCueLabel } from "./format-thread-muted-label-cue-label";
import { formatThreadMutedPresentCueLabel } from "./format-thread-muted-present-cue-label";
import { formatThreadMutedUnmuteCueLabel } from "./format-thread-muted-unmute-cue-label";
import { ThreadMutedBannerCueView } from "./ThreadMutedBannerCueView";
import { ThreadMutedBusyCueView } from "./ThreadMutedBusyCueView";
import { ThreadMutedLabelCueView } from "./ThreadMutedLabelCueView";
import { ThreadMutedPresentCueView } from "./ThreadMutedPresentCueView";
import { ThreadMutedUnmuteCueView } from "./ThreadMutedUnmuteCueView";

export type ThreadMutedBannerViewProps = Readonly<{
  label: string;
  onUnmute?: () => void;
  unmuteBusy?: boolean;
}>;

export function ThreadMutedBannerView(props: ThreadMutedBannerViewProps) {
  const label = props.label.trim();
  if (!label) {
    return null;
  }
  return (
    <div
      className="pt-thread-muted-banner flex items-center justify-between gap-2 px-3 py-1.5 text-[11px] text-zinc-600 dark:text-zinc-300"
      data-testid="thread-muted-banner"
      role="status"
    >
      <ThreadMutedPresentCueView label={formatThreadMutedPresentCueLabel(true)} />
      <ThreadMutedLabelCueView label={formatThreadMutedLabelCueLabel(label)} />
      <ThreadMutedUnmuteCueView
        label={formatThreadMutedUnmuteCueLabel(Boolean(props.onUnmute))}
      />
      <ThreadMutedBusyCueView
        label={formatThreadMutedBusyCueLabel(props.unmuteBusy === true)}
      />
      <ThreadMutedBannerCueView label={formatThreadMutedBannerCueLabel(true)} />
      <span className="pt-thread-muted-banner-label" data-testid="thread-muted-banner-label">
        {label}
      </span>
      {props.onUnmute ? (
        <Button
          type="button"
          size="sm"
          variant="outline"
          className="h-7 px-2 text-[10px]"
          data-testid="thread-muted-banner-unmute"
          disabled={props.unmuteBusy === true}
          onClick={() => {
            props.onUnmute?.();
          }}
        >
          Unmute
        </Button>
      ) : null}
    </div>
  );
}
