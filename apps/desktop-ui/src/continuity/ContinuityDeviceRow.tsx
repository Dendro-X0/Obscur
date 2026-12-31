/**
 * HFR20 — linked Continuity device row.
 * Remaster ports only · ≠ Continuity Pass invent · ≠ live multi-device sync.
 */

import { Avatar, AvatarFallback } from "@dweb/ui-kit/avatar";
import { Button } from "@dweb/ui-kit/button";
import { cn } from "@dweb/ui-kit/cn";
import { HUMAN_FIRST_HFR20_STAMP } from "../human-first-remaster-hfr20";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import type { ContinuityLinkedDevice } from "./continuity-linked-devices";

export type ContinuityDeviceRowProps = Readonly<{
  device: ContinuityLinkedDevice;
  busy?: boolean;
  onRevoke?: (deviceId: string) => void;
}>;

const initialsFrom = (label: string): string => {
  const trimmed = label.trim();
  if (!trimmed) {
    return "D";
  }
  const parts = trimmed.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0]!.slice(0, 1)}${parts[1]!.slice(0, 1)}`.toUpperCase();
  }
  return trimmed.slice(0, 2).toUpperCase();
};

export function ContinuityDeviceRow(props: ContinuityDeviceRowProps) {
  const revoked = typeof props.device.revokedAtUnixMs === "number";
  return (
    <li
      className={cn(
        "continuity-device-row continuity-device-row--pb8v1",
        "rounded-[20px] border border-border/50 bg-card/40 px-3 py-2.5 backdrop-blur-md",
      )}
      data-testid="continuity-device-row"
      data-revoked={revoked ? "true" : "false"}
      data-obscur-visual={`${HUMAN_FIRST_HFR20_STAMP} ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
    >
      <Avatar className="continuity-device-avatar">
        <AvatarFallback>{initialsFrom(props.device.label)}</AvatarFallback>
      </Avatar>
      <div className="continuity-device-meta">
        <div className="continuity-device-title-row">
          <span data-testid="continuity-device-row-label" className="continuity-device-label">
            {props.device.label}
          </span>
          <span
            className="continuity-device-state-pill"
            data-testid="continuity-device-state"
            data-state={revoked ? "revoked" : "active"}
          >
            {revoked ? "REVOKED" : "ACTIVE"}
          </span>
        </div>
        <span className="muted continuity-device-id">
          {props.device.deviceId.slice(0, 12)}…
        </span>
      </div>
      {!revoked && props.onRevoke ? (
        <Button
          type="button"
          size="sm"
          variant="outline"
          disabled={props.busy}
          data-testid={`continuity-m5-revoke-${props.device.deviceId}`}
          onClick={() => props.onRevoke?.(props.device.deviceId)}
        >
          Revoke
        </Button>
      ) : null}
    </li>
  );
}
