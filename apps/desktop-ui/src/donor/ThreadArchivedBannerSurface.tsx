/**
 * U12 / PB8V1 — presentational thread archived banner.
 * Props only · ≠ Soft L3 invent · ≠ archive sync Pass · ≠ Search rewrite.
 */

import { Button } from "@dweb/ui-kit/button";
import { cn } from "@dweb/ui-kit/cn";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";

export type ThreadArchivedBannerSurfaceProps = Readonly<{
  label: string;
  onUnarchive?: () => void;
  unarchiveBusy?: boolean;
}>;

export function ThreadArchivedBannerSurface(props: ThreadArchivedBannerSurfaceProps) {
  const label = props.label.trim();
  if (!label) {
    return null;
  }
  return (
    <div
      className={cn(
        "pt-thread-archived-banner thread-archived-banner-surface thread-archived-banner-surface--pb8v1",
        "flex items-center justify-between gap-2 border-b border-border/50 bg-muted/40 px-3 py-1.5 text-[11px] text-muted-foreground backdrop-blur-sm",
      )}
      data-testid="thread-archived-banner"
      data-u12-donor="true"
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      role="status"
    >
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
          className="h-7 rounded-full px-2.5 text-[10px] font-bold"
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
