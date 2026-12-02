/**
 * U12 — presentational thread marked-unread banner.
 * Props only · ≠ Soft L3 invent · ≠ unread sync Pass · ≠ Tor Verified.
 */

import { Button } from "@dweb/ui-kit/button";

export type ThreadMarkedUnreadBannerSurfaceProps = Readonly<{
  label: string;
  onMarkRead?: () => void;
  markReadBusy?: boolean;
}>;

export function ThreadMarkedUnreadBannerSurface(
  props: ThreadMarkedUnreadBannerSurfaceProps,
) {
  const label = props.label.trim();
  if (!label) {
    return null;
  }
  return (
    <div
      className="pt-thread-marked-unread-banner thread-marked-unread-banner-surface flex items-center justify-between gap-2 px-3 py-1.5 text-[11px] text-zinc-600 dark:text-zinc-300"
      data-testid="thread-marked-unread-banner"
      data-u12-donor="true"
      role="status"
    >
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
