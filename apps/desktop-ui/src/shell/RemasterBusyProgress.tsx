/**
 * HFR22 / UXW1 — remaster busy / connecting progress (T5).
 * ≠ Continuity Pass invent · ≠ Soft L3 invent · ≠ MainShell dump.
 */

import { Progress } from "@dweb/ui-kit/progress";
import { HUMAN_FIRST_HFR22_STAMP } from "../human-first-remaster-hfr22";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import { UI_UX_WRAP_WAVE1_STAMP } from "../ui-ux-wrap-wave1";

export type RemasterBusyProgressProps = Readonly<{
  value?: number;
  label?: string;
  indeterminate?: boolean;
  testId?: string;
}>;

export function RemasterBusyProgress(props: RemasterBusyProgressProps) {
  const value = props.indeterminate ? 66 : (props.value ?? 0);

  return (
    <div
      className="remaster-busy-progress remaster-busy-progress--uxw1 remaster-busy-progress--pb8v1"
      data-testid={props.testId ?? "remaster-busy-progress"}
      data-obscur-visual={`${HUMAN_FIRST_HFR22_STAMP} ${UI_UX_WRAP_WAVE1_STAMP} ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      role="status"
      aria-live="polite"
    >
      {props.label ? (
        <p className="remaster-busy-progress-label muted">{props.label}</p>
      ) : null}
      <Progress
        value={value}
        size="small"
        variant="default"
        className="remaster-busy-progress-bar"
      />
    </div>
  );
}
