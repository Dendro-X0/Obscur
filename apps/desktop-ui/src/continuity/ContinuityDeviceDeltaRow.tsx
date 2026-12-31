/**
 * CDD1 — device-delta residue row (donor densify).
 * liveDeltaSyncClaimable=false · ≠ Continuity Pass invent.
 */

import { cn } from "@dweb/ui-kit/cn";
import { HUMAN_FIRST_HFR20_STAMP } from "../human-first-remaster-hfr20";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import type { ContinuityDeviceDeltaRecord } from "./continuity-device-delta";

export type ContinuityDeviceDeltaRowProps = Readonly<{
  row: ContinuityDeviceDeltaRecord;
}>;

export function ContinuityDeviceDeltaRow(props: ContinuityDeviceDeltaRowProps) {
  const { row } = props;
  return (
    <li
      className={cn(
        "continuity-device-row continuity-device-delta-row continuity-device-delta-row--pb8v1",
        "rounded-[20px] border border-border/50 bg-card/40 px-3 py-2.5 backdrop-blur-md",
      )}
      data-testid="continuity-cut16-row"
      data-direction={row.direction}
      data-status={row.status}
      data-live-delta-sync-claimable="false"
      data-obscur-visual={`${HUMAN_FIRST_HFR20_STAMP} cdd1 ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
    >
      <div className="continuity-device-meta">
        <div className="continuity-device-title-row">
          <span className="continuity-device-label" data-testid="continuity-cut16-row-id">
            {row.deltaId.slice(0, 8)}…
          </span>
          <span
            className="continuity-device-state-pill"
            data-testid="continuity-cut16-row-status"
            data-state={row.status}
          >
            {row.status.toUpperCase()}
          </span>
          <span
            className="continuity-device-state-pill continuity-device-delta-direction"
            data-testid="continuity-cut16-row-direction"
            data-direction={row.direction}
          >
            {row.direction === "outgoing" ? "OUT" : "IN"}
          </span>
        </div>
        <span className="muted continuity-device-id">
          target {row.targetDeviceId.slice(0, 12)}…
        </span>
      </div>
    </li>
  );
}
