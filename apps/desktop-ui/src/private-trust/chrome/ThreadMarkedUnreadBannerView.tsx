/**
 * U31 / U89 — presentational thread marked-unread banner.
 * ≠ Soft L3 invent · ≠ unread sync Pass · ≠ Tor Verified · ≠ MainShell.
 * U89 L-BATCH marked-unread-banner cues · ≠ unread sync Pass.
 */

import { Button } from "@dweb/ui-kit/button";
import { formatThreadMarkedUnreadBannerCueLabel } from "./format-thread-marked-unread-banner-cue-label";
import { formatThreadMarkedUnreadBusyCueLabel } from "./format-thread-marked-unread-busy-cue-label";
import { formatThreadMarkedUnreadLabelCueLabel } from "./format-thread-marked-unread-label-cue-label";
import { formatThreadMarkedUnreadMarkReadCueLabel } from "./format-thread-marked-unread-mark-read-cue-label";
import { formatThreadMarkedUnreadPresentCueLabel } from "./format-thread-marked-unread-present-cue-label";
import { ThreadMarkedUnreadBannerCueView } from "./ThreadMarkedUnreadBannerCueView";
import { ThreadMarkedUnreadBusyCueView } from "./ThreadMarkedUnreadBusyCueView";
import { ThreadMarkedUnreadLabelCueView } from "./ThreadMarkedUnreadLabelCueView";
import { ThreadMarkedUnreadMarkReadCueView } from "./ThreadMarkedUnreadMarkReadCueView";
import { ThreadMarkedUnreadPresentCueView } from "./ThreadMarkedUnreadPresentCueView";

export type ThreadMarkedUnreadBannerViewProps = Readonly<{
  label: string;
  onMarkRead?: () => void;
  markReadBusy?: boolean;
}>;

export function ThreadMarkedUnreadBannerView(
  props: ThreadMarkedUnreadBannerViewProps,
) {
  const label = props.label.trim();
  if (!label) {
    return null;
  }
  return (
    <div
      className="pt-thread-marked-unread-banner flex items-center justify-between gap-2 px-3 py-1.5 text-[11px] text-zinc-600 dark:text-zinc-300"
      data-testid="thread-marked-unread-banner"
      role="status"
    >
      <ThreadMarkedUnreadPresentCueView
        label={formatThreadMarkedUnreadPresentCueLabel(true)}
      />
      <ThreadMarkedUnreadLabelCueView
        label={formatThreadMarkedUnreadLabelCueLabel(label)}
      />
      <ThreadMarkedUnreadMarkReadCueView
        label={formatThreadMarkedUnreadMarkReadCueLabel(Boolean(props.onMarkRead))}
      />
      <ThreadMarkedUnreadBusyCueView
        label={formatThreadMarkedUnreadBusyCueLabel(props.markReadBusy === true)}
      />
      <ThreadMarkedUnreadBannerCueView
        label={formatThreadMarkedUnreadBannerCueLabel(true)}
      />
      <span
        className="pt-thread-marked-unread-banner-label"
        data-testid="thread-marked-unread-banner-label"
      >
        {label}
      </span>
      {props.onMarkRead ? (
        <Button
          type="button"
          size="sm"
          variant="outline"
          className="h-7 px-2 text-[10px]"
          data-testid="thread-marked-unread-banner-mark-read"
          disabled={props.markReadBusy === true}
          onClick={() => {
            props.onMarkRead?.();
          }}
        >
          Mark read
        </Button>
      ) : null}
    </div>
  );
}
