/**
 * U11 / PB8V1 — presentational thread muted banner.
 * Props only · ≠ Soft L3 invent · ≠ mute sync Pass · ≠ Search rewrite.
 */

import { Button } from "@dweb/ui-kit/button";
import { cn } from "@dweb/ui-kit/cn";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";

export type ThreadMutedBannerSurfaceProps = Readonly<{
  label: string;
  onUnmute?: () => void;
  unmuteBusy?: boolean;
}>;

export function ThreadMutedBannerSurface(props: ThreadMutedBannerSurfaceProps) {
  const label = props.label.trim();
  if (!label) {
    return null;
  }
  return (
    <div
      className={cn(
        "pt-thread-muted-banner thread-muted-banner-surface thread-muted-banner-surface--pb8v1",
        "flex items-center justify-between gap-2 border-b border-border/50 bg-muted/40 px-3 py-1.5 text-[11px] text-muted-foreground backdrop-blur-sm",
      )}
      data-testid="thread-muted-banner"
      data-u11-donor="true"
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      role="status"
    >
      <span className="pt-thread-muted-banner-label" data-testid="thread-muted-banner-label">
        {label}
      </span>
      {props.onUnmute ? (
        <Button
          type="button"
          size="sm"
          variant="outline"
          className="h-7 rounded-full px-2.5 text-[10px] font-bold"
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
