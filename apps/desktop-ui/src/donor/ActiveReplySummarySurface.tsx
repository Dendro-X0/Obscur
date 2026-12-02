/**
 * C2 — presentational active-reply summary strip.
 * Props only · ≠ Soft L3 invent · ≠ multiparty reply Pass · ≠ Tor Verified.
 */

import { Button } from "@dweb/ui-kit/button";

export type ActiveReplySummarySurfaceProps = Readonly<{
  label: string;
  onClear?: () => void;
  clearBusy?: boolean;
}>;

export function ActiveReplySummarySurface(props: ActiveReplySummarySurfaceProps) {
  const label = props.label.trim();
  if (!label) {
    return null;
  }
  const clearBusy = props.clearBusy === true;
  return (
    <div
      className="pt-active-reply-cue active-reply-summary-surface flex items-center justify-between gap-2 text-[11px] text-zinc-600 dark:text-zinc-300"
      data-testid="active-reply-cue"
      data-c2-donor="true"
      role="status"
    >
      <span className="pt-active-reply-cue-label" data-testid="active-reply-cue-label">
        {label}
      </span>
      {props.onClear ? (
        <Button
          type="button"
          size="sm"
          variant="outline"
          className="h-7 px-2 text-[10px]"
          data-testid="active-reply-cue-clear"
          disabled={clearBusy}
          onClick={() => {
            props.onClear?.();
          }}
        >
          Clear reply
        </Button>
      ) : null}
    </div>
  );
}
