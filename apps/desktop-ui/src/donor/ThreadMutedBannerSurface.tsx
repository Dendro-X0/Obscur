/**
 * U11 — presentational thread muted banner.
 * Props only · ≠ Soft L3 invent · ≠ mute sync Pass · ≠ Tor Verified.
 */

import { Button } from "@dweb/ui-kit/button";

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
      className="pt-thread-muted-banner thread-muted-banner-surface flex items-center justify-between gap-2 px-3 py-1.5 text-[11px] text-zinc-600 dark:text-zinc-300"
      data-testid="thread-muted-banner"
      data-u11-donor="true"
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
