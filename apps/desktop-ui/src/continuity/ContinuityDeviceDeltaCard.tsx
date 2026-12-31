/**
 * CDD1 / Phase N2 — Continuity device-delta card (Cut16 residue · Devices scope).
 * Live delta sync not offered · liveDeltaSyncClaimable=false · ≠ Continuity Pass · ≠ Soft L3 invent.
 */

import { Button } from "@dweb/ui-kit/button";
import { cn } from "@dweb/ui-kit/cn";
import { HUMAN_FIRST_HFR20_STAMP } from "../human-first-remaster-hfr20";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import type { ContinuityDeviceDeltaRecord } from "./continuity-device-delta";
import type { ContinuityLinkedDevice } from "./continuity-linked-devices";
import { ContinuityDeviceDeltaRow } from "./ContinuityDeviceDeltaRow";

export type ContinuityDeviceDeltaCardProps = Readonly<{
  busy: boolean;
  linkedDevices: ReadonlyArray<ContinuityLinkedDevice>;
  deviceDeltas: ReadonlyArray<ContinuityDeviceDeltaRecord>;
  deltaTargetDeviceId: string;
  lastDeltaOfferJson: string | null;
  lastDeltaCode: string | null;
  liveDeltaSyncClaimable: false;
  canCreate: boolean;
  onDeltaTargetDeviceIdChange: (value: string) => void;
  onCreate: () => void;
  onRefresh: () => void;
}>;

export function ContinuityDeviceDeltaCard(props: ContinuityDeviceDeltaCardProps) {
  const activeDevices = props.linkedDevices.filter(
    (device) => typeof device.revokedAtUnixMs !== "number",
  );

  return (
    <section
      className={cn(
        "continuity-backup-card continuity-cut16 continuity-device-delta-card continuity-device-delta-card--pb8v1",
        "rounded-[24px] border border-border/55 bg-card/55 p-4 backdrop-blur-xl",
      )}
      data-testid="continuity-cut16-device-deltas"
      data-obscur-visual={`${HUMAN_FIRST_HFR20_STAMP} cdd1 ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-live-delta-sync-claimable="false"
    >
      <header className="continuity-backup-card-header">
        <h3 data-testid="continuity-cut16-title">Device updates</h3>
        <p className="muted" data-testid="continuity-cut16-sub">
          Local opaque offer residue only · live delta sync not offered · Continuity Pass not claimed.
        </p>
      </header>

      <label data-testid="continuity-cut16-target-label">
        Target linked device
        {activeDevices.length > 0 ? (
          <select
            data-testid="continuity-cut16-target-select"
            value={
              activeDevices.some((device) => device.deviceId === props.deltaTargetDeviceId)
                ? props.deltaTargetDeviceId
                : ""
            }
            disabled={props.busy || !props.canCreate}
            onChange={(event) => props.onDeltaTargetDeviceIdChange(event.target.value)}
          >
            <option value="">First active device</option>
            {activeDevices.map((device) => (
              <option key={device.deviceId} value={device.deviceId}>
                {device.label} · {device.deviceId.slice(0, 8)}…
              </option>
            ))}
          </select>
        ) : (
          <input
            type="text"
            data-testid="continuity-cut16-target"
            value={props.deltaTargetDeviceId}
            disabled={props.busy || !props.canCreate}
            onChange={(event) => props.onDeltaTargetDeviceIdChange(event.target.value)}
            placeholder="Enroll a device first, or paste a device id"
          />
        )}
      </label>
      {activeDevices.length > 0 ? (
        <span className="sr-only" data-testid="continuity-cut16-target">
          {props.deltaTargetDeviceId}
        </span>
      ) : null}

      <div className="continuity-actions continuity-backup-primary">
        <Button
          type="button"
          disabled={props.busy || !props.canCreate}
          data-testid="continuity-cut16-create"
          onClick={props.onCreate}
        >
          Create update offer
        </Button>
        <Button
          type="button"
          variant="outline"
          disabled={props.busy}
          data-testid="continuity-cut16-refresh"
          onClick={props.onRefresh}
        >
          Refresh
        </Button>
      </div>

      {props.lastDeltaOfferJson && props.lastDeltaCode ? (
        <div className="continuity-device-delta-offer-out" data-testid="continuity-cut16-last-offer">
          <p className="continuity-device-delta-code-line">
            Offer code{" "}
            <strong data-testid="continuity-cut16-last-code">{props.lastDeltaCode}</strong>
            <span className="muted"> · JSON {props.lastDeltaOfferJson.length} chars · share out of band</span>
          </p>
        </div>
      ) : null}

      <p className="muted" data-testid="continuity-cut16-count">
        Device updates: {props.deviceDeltas.length}
        {" · live delta sync not offered"}
        {" · liveDeltaSyncClaimable="}
        {String(props.liveDeltaSyncClaimable)}
        {" · ≠ Continuity Pass"}
      </p>

      <ul data-testid="continuity-cut16-list" className="continuity-device-list">
        {props.deviceDeltas.length === 0 ? (
          <li className="muted" data-testid="continuity-cut16-empty">
            No device updates recorded yet. Create an offer after a device is enrolled.
          </li>
        ) : (
          props.deviceDeltas.map((row) => (
            <ContinuityDeviceDeltaRow key={`${row.direction}-${row.deltaId}`} row={row} />
          ))
        )}
      </ul>
    </section>
  );
}
