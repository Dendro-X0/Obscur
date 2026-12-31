/**
 * PTH1 / UXW1 — product status strip (replaces cue-mine *CueView theater on PTH face).
 * Optional action · no Copy chrome · ≠ Soft L3 invent · ≠ MainShell.
 */

import { Button } from "@dweb/ui-kit/button";

export type ProductStatusStripProps = Readonly<{
  label: string;
  testId: string;
  actionLabel?: string;
  actionTestId?: string;
  actionDisabled?: boolean;
  onAction?: () => void;
}>;

export function ProductStatusStrip(props: ProductStatusStripProps) {
  const label = props.label.trim();
  if (!label) {
    return null;
  }
  return (
    <div
      className="pt-product-status-strip pt-product-status-strip--uxw1 flex items-center justify-between gap-2 rounded-md border border-border/50 bg-muted/40 px-3 py-1.5 text-[11px] text-muted-foreground"
      data-testid={props.testId}
      data-obscur-visual="pth1 uxw1"
      role="status"
    >
      <span data-testid={`${props.testId}-label`}>{label}</span>
      {props.onAction && props.actionLabel ? (
        <Button
          type="button"
          size="sm"
          variant="outline"
          className="h-7 px-2 text-[10px]"
          data-testid={props.actionTestId ?? `${props.testId}-action`}
          disabled={props.actionDisabled === true}
          onClick={props.onAction}
        >
          {props.actionLabel}
        </Button>
      ) : null}
    </div>
  );
}
