/**
 * U7 / U110 — presentational jump-to-first-unread chip (when unread divider exists).
 * ≠ Soft L3 invent · ≠ Continuity invent · ≠ push invent · ≠ Tor Verified.
 * U110 L-BATCH jump-to-first-unread cues · ≠ unread sync Pass.
 */

import { Button } from "@dweb/ui-kit/button";
import { JumpToFirstUnreadAvailableCueView } from "./JumpToFirstUnreadAvailableCueView";
import { JumpToFirstUnreadDisabledCueView } from "./JumpToFirstUnreadDisabledCueView";
import { JumpToFirstUnreadJumpCueView } from "./JumpToFirstUnreadJumpCueView";
import { JumpToFirstUnreadLabelCueView } from "./JumpToFirstUnreadLabelCueView";
import { JumpToFirstUnreadPresentCueView } from "./JumpToFirstUnreadPresentCueView";
import { formatJumpToFirstUnreadAvailableCueLabel } from "./format-jump-to-first-unread-available-cue-label";
import { formatJumpToFirstUnreadDisabledCueLabel } from "./format-jump-to-first-unread-disabled-cue-label";
import { formatJumpToFirstUnreadJumpCueLabel } from "./format-jump-to-first-unread-jump-cue-label";
import { formatJumpToFirstUnreadLabelCueLabel } from "./format-jump-to-first-unread-label-cue-label";
import { formatJumpToFirstUnreadPresentCueLabel } from "./format-jump-to-first-unread-present-cue-label";

export type JumpToFirstUnreadChipProps = Readonly<{
  onJump: () => void;
  disabled?: boolean;
  label?: string;
}>;

export function JumpToFirstUnreadChip(props: JumpToFirstUnreadChipProps) {
  const label = (props.label ?? "Unread").trim() || "Unread";
  const propsLabel = props.label?.trim() || "";
  const disabled = props.disabled === true;
  const jumpAvailable = typeof props.onJump === "function";
  const available = jumpAvailable && !disabled;
  return (
    <>
      <JumpToFirstUnreadPresentCueView
        label={formatJumpToFirstUnreadPresentCueLabel(label)}
      />
      <JumpToFirstUnreadLabelCueView
        label={formatJumpToFirstUnreadLabelCueLabel(propsLabel)}
      />
      <JumpToFirstUnreadJumpCueView
        label={formatJumpToFirstUnreadJumpCueLabel(jumpAvailable)}
      />
      <JumpToFirstUnreadDisabledCueView
        label={formatJumpToFirstUnreadDisabledCueLabel(disabled)}
      />
      <JumpToFirstUnreadAvailableCueView
        label={formatJumpToFirstUnreadAvailableCueLabel(available)}
      />
      <div
        className="pt-jump-first-unread-chip"
        data-testid="jump-to-first-unread-chip"
      >
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="jump-to-first-unread-chip-button"
          disabled={disabled}
          onClick={props.onJump}
        >
          {label}
        </Button>
      </div>
    </>
  );
}
