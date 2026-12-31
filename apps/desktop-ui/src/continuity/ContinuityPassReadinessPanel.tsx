import { useState } from "react";
import { Button } from "@dweb/ui-kit/button";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import {
  continuityDualDeviceL2Met,
  continuityPassMarketingClaimable,
  type ContinuityDualDeviceL2Artifact,
} from "./continuity-dual-device-l2";
import { readContinuityDualDeviceL2ArtifactFromWindow } from "./continuity-dual-device-l2-window";
import {
  evaluateContinuityPassReadiness,
  remasterContinuityPassReadinessInput,
  type ContinuityPassReadinessInput,
} from "./continuity-pass-readiness";
import type { ContinuityPorts } from "./ports";

/**
 * R6a / R41 / R199 / FP1 / Wave 14 — Continuity Pass readiness · pb8v1 soak densify.
 * ≠ Continuity invent · ≠ Soft L3 invent · ≠ MainShell.
 */

export type ContinuityPassReadinessPanelProps = Readonly<{
  ports: ContinuityPorts;
  /** Test/override input; default derives from remaster Cuts 7–15 + pairing probe. */
  input?: ContinuityPassReadinessInput;
  /** Dual-device L2 soak artifact (optional; else window inject). */
  dualDeviceArtifact?: ContinuityDualDeviceL2Artifact | null;
}>;

const portsHavePairing = (ports: ContinuityPorts): boolean => (
  typeof (ports as { createPairingSession?: unknown }).createPairingSession === "function"
);

export function ContinuityPassReadinessPanel(props: ContinuityPassReadinessPanelProps) {
  const [refreshTick, setRefreshTick] = useState(0);
  const [status, setStatus] = useState<string | null>(null);

  // refreshTick forces re-read of window dual-device artifact after operator refresh.
  void refreshTick;

  const dualDeviceArtifact = props.dualDeviceArtifact !== undefined
    ? props.dualDeviceArtifact
    : readContinuityDualDeviceL2ArtifactFromWindow();
  const input = props.input ?? remasterContinuityPassReadinessInput({
    hasPairingPath: portsHavePairing(props.ports),
    dualDeviceL2Pass: continuityDualDeviceL2Met(dualDeviceArtifact),
  });
  const readiness = evaluateContinuityPassReadiness(input);
  const marketingClaimable = continuityPassMarketingClaimable(dualDeviceArtifact);
  const honesty = marketingClaimable
    ? "Continuity Pass — remaster methods + dual-device L2"
    : readiness.honesty;

  return (
    <aside
      className={`continuity-pass-readiness continuity-pass-readiness--${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-testid="continuity-pass-readiness"
      data-lab-soak-panel="true"
      data-obscur-visual={`hfr1 ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-pass-claimable={readiness.passClaimable ? "true" : "false"}
      data-marketing-claimable={marketingClaimable ? "true" : "false"}
      data-dual-device-l2={continuityDualDeviceL2Met(dualDeviceArtifact) ? "met" : "owed"}
    >
      <h3 data-testid="continuity-pass-readiness-title">Continuity Pass readiness</h3>
      <Button
        type="button"
        size="sm"
        variant="outline"
        data-testid="continuity-pass-readiness-refresh"
        onClick={() => {
          setRefreshTick((n) => n + 1);
          setStatus("Readiness refreshed · Continuity invent not claimed");
        }}
      >
        Refresh readiness
      </Button>
      <p className="muted" data-testid="continuity-pass-readiness-honesty">
        {honesty}
      </p>
      <p className="muted" data-testid="continuity-pass-readiness-summary">
        {readiness.metCount} met · {readiness.owedCount} owed
        {marketingClaimable ? " · Continuity Pass" : " · Continuity invent not claimed here"}
      </p>
      <ul className="continuity-pass-criteria">
        {readiness.criteria.map((row) => (
          <li
            key={row.id}
            data-testid="continuity-pass-criterion"
            data-criterion={row.id}
            data-state={row.state}
          >
            <strong data-testid="continuity-pass-criterion-label">{row.label}</strong>
            <span className="muted" data-testid="continuity-pass-criterion-detail">
              {" "}· {row.state} · {row.detail}
            </span>
          </li>
        ))}
      </ul>
      {status ? (
        <p className="muted" data-testid="continuity-pass-readiness-status">{status}</p>
      ) : null}
    </aside>
  );
}
