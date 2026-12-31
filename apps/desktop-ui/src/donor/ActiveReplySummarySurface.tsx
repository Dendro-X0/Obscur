/**
 * C2 / PB8V1 — presentational active-reply summary strip.
 * Props only · ≠ Soft L3 invent · ≠ multiparty reply Pass · ≠ Search rewrite.
 */

import { Button } from "@dweb/ui-kit/button";
import { cn } from "@dweb/ui-kit/cn";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";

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
      className={cn(
        "pt-active-reply-cue active-reply-summary-surface active-reply-summary-surface--pb8v1",
        "flex items-center justify-between gap-2 rounded-xl border border-border/50 bg-muted/30 px-2.5 py-1.5 text-[11px] text-muted-foreground",
      )}
      data-testid="active-reply-cue"
      data-c2-donor="true"
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      role="status"
    >
      <span className="pt-active-reply-cue-label font-medium" data-testid="active-reply-cue-label">
        {label}
      </span>
      {props.onClear ? (
        <Button
          type="button"
          size="sm"
          variant="outline"
          className="h-7 rounded-full px-2.5 text-[10px] font-bold"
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
