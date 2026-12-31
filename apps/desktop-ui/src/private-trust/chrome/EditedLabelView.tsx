/**
 * U18 / U112 — presentational edited-message indicator (props-driven).
 * ≠ Soft L3 invent · ≠ Continuity invent · ≠ edit sync Pass · ≠ Tor Verified.
 * U112 L-BATCH edited-label cues · ≠ edit sync Pass.
 */

import { EditedLabelEditedCueView } from "./EditedLabelEditedCueView";
import { EditedLabelLabelCueView } from "./EditedLabelLabelCueView";
import { EditedLabelPresentCueView } from "./EditedLabelPresentCueView";
import { EditedLabelShownCueView } from "./EditedLabelShownCueView";
import { EditedLabelVisibleCueView } from "./EditedLabelVisibleCueView";
import { formatEditedLabelEditedCueLabel } from "./format-edited-label-edited-cue-label";
import { formatEditedLabelLabelCueLabel } from "./format-edited-label-label-cue-label";
import { formatEditedLabelPresentCueLabel } from "./format-edited-label-present-cue-label";
import { formatEditedLabelShownCueLabel } from "./format-edited-label-shown-cue-label";
import { formatEditedLabelVisibleCueLabel } from "./format-edited-label-visible-cue-label";

export type EditedLabelViewProps = Readonly<{
  label: string;
}>;

export function EditedLabelView(props: EditedLabelViewProps) {
  const label = props.label.trim();
  if (!label) {
    return null;
  }
  return (
    <>
      <EditedLabelPresentCueView
        label={formatEditedLabelPresentCueLabel(label)}
      />
      <EditedLabelLabelCueView label={formatEditedLabelLabelCueLabel(label)} />
      <EditedLabelEditedCueView
        label={formatEditedLabelEditedCueLabel(label)}
      />
      <EditedLabelVisibleCueView
        label={formatEditedLabelVisibleCueLabel(label)}
      />
      <EditedLabelShownCueView label={formatEditedLabelShownCueLabel(label)} />
      <span
        className="pt-edited-label muted"
        data-testid="edited-label"
        aria-label={label}
      >
        {label}
      </span>
    </>
  );
}
