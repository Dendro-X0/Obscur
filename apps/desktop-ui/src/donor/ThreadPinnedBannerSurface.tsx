/**
 * U11 — presentational thread pinned banner.
 * Props only · ≠ Soft L3 invent · ≠ pin sync Pass · ≠ Tor Verified.
 */

import { Button } from "@dweb/ui-kit/button";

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
      className="pt-thread-pinned-banner thread-pinned-banner-surface flex items-center justify-between gap-2 px-3 py-1.5 text-[11px] text-zinc-600 dark:text-zinc-300"
      data-testid="thread-pinned-banner"
      data-u11-donor="true"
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
