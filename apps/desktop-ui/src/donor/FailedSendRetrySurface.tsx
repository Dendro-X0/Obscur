/**
 * U10 / PB8V1 — presentational failed-send retry control.
 * Props only · ≠ Soft L3 invent · ≠ delivered invent · ≠ Search rewrite.
 */

import { cn } from "@dweb/ui-kit/cn";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";

export type FailedSendRetrySurfaceProps = Readonly<{
  label: string;
  onRetry: () => void;
  disabled?: boolean;
  busy?: boolean;
}>;

export function FailedSendRetrySurface(props: FailedSendRetrySurfaceProps) {
  const label = props.label.trim();
  if (!label) {
    return null;
  }
  const busy = props.busy === true;
  return (
    <button
      type="button"
      className={cn(
        "pt-failed-send-retry failed-send-retry-surface failed-send-retry-surface--pb8v1",
        "rounded-full px-1.5 text-[10px] font-bold uppercase tracking-wide text-rose-600 underline-offset-2",
        "hover:underline dark:text-rose-400",
      )}
      data-testid="failed-send-retry"
      data-u10-donor="true"
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-busy={busy ? "true" : "false"}
      disabled={props.disabled === true || busy}
      aria-label={busy ? "Retrying…" : label}
      onClick={() => {
        props.onRetry();
      }}
    >
      {busy ? "Retrying…" : label}
    </button>
  );
}
