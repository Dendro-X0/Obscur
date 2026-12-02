/**
 * U12 — presentational thread archived banner.
 * Props only · ≠ Soft L3 invent · ≠ archive sync Pass · ≠ Tor Verified.
 */

import { Button } from "@dweb/ui-kit/button";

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
      className="pt-thread-archived-banner thread-archived-banner-surface flex items-center justify-between gap-2 px-3 py-1.5 text-[11px] text-zinc-600 dark:text-zinc-300"
      data-testid="thread-archived-banner"
      data-u12-donor="true"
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
          className="h-7 px-2 text-[10px]"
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
