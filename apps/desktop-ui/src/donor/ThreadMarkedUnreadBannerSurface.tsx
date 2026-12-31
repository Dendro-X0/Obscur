/**
 * U12 / PB8V1 — presentational thread marked-unread banner.
 * Props only · ≠ Soft L3 invent · ≠ unread sync Pass · ≠ Search rewrite.
 */

import { Button } from "@dweb/ui-kit/button";
import { cn } from "@dweb/ui-kit/cn";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";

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
      className={cn(
        "pt-thread-marked-unread-banner thread-marked-unread-banner-surface thread-marked-unread-banner-surface--pb8v1",
        "flex items-center justify-between gap-2 border-b border-border/50 bg-muted/40 px-3 py-1.5 text-[11px] text-muted-foreground backdrop-blur-sm",
      )}
      data-testid="thread-marked-unread-banner"
      data-u12-donor="true"
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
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
          className="h-7 rounded-full px-2.5 text-[10px] font-bold"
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
