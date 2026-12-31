import { useState } from "react";
import { Button } from "@dweb/ui-kit/button";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import {
  softL3FixedMarketingClaimable,
  type SoftL3DualDeviceL2Artifact,
} from "./soft-l3-dual-device-l2";
import { SL3F_VISUAL_STAMP } from "./soft-l3-fixed-budgets";
import {
  evaluateSoftL3FixedReadiness,
  remasterSoftL3FixedReadinessInput,
  remasterSoftL3FixedReadinessInputFromMeshArtifact,
  type SoftL3FixedReadinessInput,
} from "./soft-l3-fixed-readiness";
import { readSoftL3MeshL2ArtifactFromWindow } from "./soft-l3-mesh-l2-window";

/**
 * R9b / R19 / R40 / RP1 / M3a / Wave 14 — Soft L3 Fixed readiness · pb8v1 soak densify.
 * ≠ invent Soft L3 Fixed Pass · ≠ Soft L3 invent · ≠ MainShell · mesh L2 owed until Pass tip.
 */

export type SoftL3FixedReadinessPanelProps = Readonly<{
  input?: SoftL3FixedReadinessInput;
  /** Soft L3 mesh dual-device soak artifact (optional; else window inject). */
  meshArtifact?: SoftL3DualDeviceL2Artifact | null;
}>;

export function SoftL3FixedReadinessPanel(props: SoftL3FixedReadinessPanelProps) {
  const [refreshTick, setRefreshTick] = useState(0);
  const [status, setStatus] = useState<string | null>(null);

  // refreshTick forces re-read of window mesh artifact after operator refresh.
  void refreshTick;

  const meshArtifact = props.meshArtifact !== undefined
    ? props.meshArtifact
    : readSoftL3MeshL2ArtifactFromWindow();
  const input = props.input ?? (
    meshArtifact
      ? remasterSoftL3FixedReadinessInputFromMeshArtifact(meshArtifact)
      : remasterSoftL3FixedReadinessInput()
  );
  const readiness = evaluateSoftL3FixedReadiness(input);
  const marketingClaimable = softL3FixedMarketingClaimable(meshArtifact);
  const honesty = marketingClaimable
    ? "Soft L3 Fixed — remaster methods + dual-device Soft L3 L2"
    : readiness.honesty;

  return (
    <aside
      className={`soft-l3-fixed-readiness soft-l3-fixed-readiness--${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-testid="soft-l3-fixed-readiness"
      data-lab-soak-panel="true"
      data-obscur-visual={`${SL3F_VISUAL_STAMP} ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-fixed-claimable={readiness.fixedClaimable ? "true" : "false"}
      data-marketing-claimable={marketingClaimable ? "true" : "false"}
      data-mesh-l2={meshArtifact && input.dualDeviceSoftL3L2Pass ? "met" : "owed"}
    >
      <h3 data-testid="soft-l3-fixed-readiness-title">Soft L3 Fixed readiness</h3>
      <Button
        type="button"
        size="sm"
        variant="outline"
        data-testid="soft-l3-fixed-readiness-refresh"
        onClick={() => {
          setRefreshTick((n) => n + 1);
          setStatus("Readiness refreshed · Soft L3 invent not claimed");
        }}
      >
        Refresh readiness
      </Button>
      <p className="muted" data-testid="soft-l3-fixed-readiness-honesty">
        {honesty}
      </p>
      <p className="muted" data-testid="soft-l3-fixed-readiness-summary">
        {readiness.metCount} met · {readiness.owedCount} owed
        {marketingClaimable ? " · Soft L3 Fixed" : " · Soft L3 Fixed not claimed here"}
      </p>
      <ul className="soft-l3-fixed-criteria">
        {readiness.criteria.map((row) => (
          <li
            key={row.id}
            data-testid="soft-l3-fixed-criterion"
            data-criterion={row.id}
            data-state={row.state}
          >
            <strong data-testid="soft-l3-fixed-criterion-label">{row.label}</strong>
            <span className="muted" data-testid="soft-l3-fixed-criterion-detail">
              {" "}· {row.state} · {row.detail}
            </span>
          </li>
        ))}
      </ul>
      {status ? (
        <p className="muted" data-testid="soft-l3-fixed-readiness-status">{status}</p>
      ) : null}
    </aside>
  );
}
