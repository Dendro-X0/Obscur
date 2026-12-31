/**
 * U11 / PB8V1 — presentational thread pinned banner.
 * Props only · ≠ Soft L3 invent · ≠ pin sync Pass · ≠ Search rewrite.
 */

import { Button } from "@dweb/ui-kit/button";
import { cn } from "@dweb/ui-kit/cn";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";

export type ThreadPinnedBannerSurfaceProps = Readonly<{
  label: string;
  onUnpin?: () => void;
  unpinBusy?: boolean;
}>;

export function ThreadPinnedBannerSurface(props: ThreadPinnedBannerSurfaceProps) {
  const label = props.label.trim();
  if (!label) {
    return null;
  }
  return (
    <div
      className={cn(
        "pt-thread-pinned-banner thread-pinned-banner-surface thread-pinned-banner-surface--pb8v1",
        "flex items-center justify-between gap-2 border-b border-border/50 bg-muted/40 px-3 py-1.5 text-[11px] text-muted-foreground backdrop-blur-sm",
      )}
      data-testid="thread-pinned-banner"
      data-u11-donor="true"
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      role="status"
    >
      <span className="pt-thread-pinned-banner-label" data-testid="thread-pinned-banner-label">
        {label}
      </span>
      {props.onUnpin ? (
        <Button
          type="button"
          size="sm"
          variant="outline"
          className="h-7 rounded-full px-2.5 text-[10px] font-bold"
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
