/**
 * U6 / U109 — presentational jump-to-latest chip (shown when scrolled away from bottom).
 * ≠ Soft L3 invent · ≠ Continuity invent · ≠ multiparty sync Pass · ≠ Tor Verified.
 * U109 L-BATCH jump-to-latest cues · ≠ scroll sync Pass.
 */

import { Button } from "@dweb/ui-kit/button";
import { JumpToLatestAvailableCueView } from "./JumpToLatestAvailableCueView";
import { JumpToLatestDisabledCueView } from "./JumpToLatestDisabledCueView";
import { JumpToLatestJumpCueView } from "./JumpToLatestJumpCueView";
import { JumpToLatestLabelCueView } from "./JumpToLatestLabelCueView";
import { JumpToLatestPresentCueView } from "./JumpToLatestPresentCueView";
import { formatJumpToLatestAvailableCueLabel } from "./format-jump-to-latest-available-cue-label";
import { formatJumpToLatestDisabledCueLabel } from "./format-jump-to-latest-disabled-cue-label";
import { formatJumpToLatestJumpCueLabel } from "./format-jump-to-latest-jump-cue-label";
import { formatJumpToLatestLabelCueLabel } from "./format-jump-to-latest-label-cue-label";
import { formatJumpToLatestPresentCueLabel } from "./format-jump-to-latest-present-cue-label";

export type JumpToLatestChipProps = Readonly<{
  onJump: () => void;
  disabled?: boolean;
  label?: string;
}>;

export function JumpToLatestChip(props: JumpToLatestChipProps) {
  const label = (props.label ?? "Latest").trim() || "Latest";
  const propsLabel = props.label?.trim() || "";
  const disabled = props.disabled === true;
  const jumpAvailable = typeof props.onJump === "function";
  const available = jumpAvailable && !disabled;
  return (
    <>
      <JumpToLatestPresentCueView
        label={formatJumpToLatestPresentCueLabel(label)}
      />
      <JumpToLatestLabelCueView
        label={formatJumpToLatestLabelCueLabel(propsLabel)}
      />
      <JumpToLatestJumpCueView
        label={formatJumpToLatestJumpCueLabel(jumpAvailable)}
      />
      <JumpToLatestDisabledCueView
        label={formatJumpToLatestDisabledCueLabel(disabled)}
      />
      <JumpToLatestAvailableCueView
        label={formatJumpToLatestAvailableCueLabel(available)}
      />
      <div className="pt-jump-latest-chip" data-testid="jump-to-latest-chip">
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="jump-to-latest-chip-button"
          disabled={disabled}
          onClick={props.onJump}
        >
          {label}
        </Button>
      </div>
    </>
  );
}
