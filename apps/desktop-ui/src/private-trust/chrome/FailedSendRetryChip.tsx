/**
 * U19 / U93 — presentational failed-send retry chip (props-driven).
 * ≠ Soft L3 invent · ≠ Continuity invent · ≠ delivered invent · ≠ Tor Verified.
 * U93 L-BATCH failed-send-retry cues · ≠ delivered invent.
 */

import { formatFailedSendRetryActionCueLabel } from "./format-failed-send-retry-action-cue-label";
import { formatFailedSendRetryBusyCueLabel } from "./format-failed-send-retry-busy-cue-label";
import { formatFailedSendRetryDisabledCueLabel } from "./format-failed-send-retry-disabled-cue-label";
import { formatFailedSendRetryLabelCueLabel } from "./format-failed-send-retry-label-cue-label";
import { formatFailedSendRetryPresentCueLabel } from "./format-failed-send-retry-present-cue-label";
import { FailedSendRetryActionCueView } from "./FailedSendRetryActionCueView";
import { FailedSendRetryBusyCueView } from "./FailedSendRetryBusyCueView";
import { FailedSendRetryDisabledCueView } from "./FailedSendRetryDisabledCueView";
import { FailedSendRetryLabelCueView } from "./FailedSendRetryLabelCueView";
import { FailedSendRetryPresentCueView } from "./FailedSendRetryPresentCueView";

export type FailedSendRetryChipProps = Readonly<{
  label: string;
  onRetry: () => void;
  disabled?: boolean;
  busy?: boolean;
}>;

export function FailedSendRetryChip(props: FailedSendRetryChipProps) {
  const label = props.label.trim();
  if (!label) {
    return null;
  }
  const busy = props.busy === true;
  return (
    <>
      <FailedSendRetryPresentCueView
        label={formatFailedSendRetryPresentCueLabel(true)}
      />
      <FailedSendRetryLabelCueView label={formatFailedSendRetryLabelCueLabel(label)} />
      <FailedSendRetryActionCueView
        label={formatFailedSendRetryActionCueLabel(typeof props.onRetry === "function")}
      />
      <FailedSendRetryBusyCueView label={formatFailedSendRetryBusyCueLabel(busy)} />
      <FailedSendRetryDisabledCueView
        label={formatFailedSendRetryDisabledCueLabel(props.disabled === true)}
      />
      <button
        type="button"
        className="pt-failed-send-retry text-[10px] font-medium underline-offset-2 hover:underline text-zinc-500 dark:text-zinc-400"
        data-testid="failed-send-retry"
        data-busy={busy ? "true" : "false"}
        disabled={props.disabled === true || busy}
        aria-label={busy ? "Retrying…" : label}
        onClick={() => {
          props.onRetry();
        }}
      >
        {busy ? "Retrying…" : label}
      </button>
    </>
  );
}
