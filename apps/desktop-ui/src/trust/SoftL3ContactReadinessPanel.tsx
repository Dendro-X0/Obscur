import { useState } from "react";
import { Button } from "@dweb/ui-kit/button";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import {
  softL3ContactMarketingClaimable,
  type SoftL3DualDeviceL2Artifact,
} from "./soft-l3-dual-device-l2";
import {
  evaluateSoftL3ContactReadiness,
  remasterSoftL3ContactReadinessInput,
  remasterSoftL3ContactReadinessInputFromMeshArtifact,
  type SoftL3ContactReadinessInput,
} from "./soft-l3-contact-readiness";
import { readSoftL3MeshL2ArtifactFromWindow } from "./soft-l3-mesh-l2-window";

/**
 * R42 / R198 / FP1 / Wave 14 — Soft L3 contact readiness · pb8v1 soak densify.
 * ≠ invent Soft L3 · ≠ PWA Requests · ≠ MainShell.
 */

export type SoftL3ContactReadinessPanelProps = Readonly<{
  input?: SoftL3ContactReadinessInput;
  /** Soft L3 mesh dual-device soak artifact (optional; else window inject). */
  meshArtifact?: SoftL3DualDeviceL2Artifact | null;
}>;

export function SoftL3ContactReadinessPanel(props: SoftL3ContactReadinessPanelProps) {
  const [refreshTick, setRefreshTick] = useState(0);
  const [status, setStatus] = useState<string | null>(null);

  // refreshTick forces re-read of window mesh artifact after operator refresh.
  void refreshTick;

  const meshArtifact = props.meshArtifact !== undefined
    ? props.meshArtifact
    : readSoftL3MeshL2ArtifactFromWindow();
  const input = props.input ?? (
    meshArtifact
      ? remasterSoftL3ContactReadinessInputFromMeshArtifact(meshArtifact)
      : remasterSoftL3ContactReadinessInput()
  );
  const readiness = evaluateSoftL3ContactReadiness(input);
  const marketingClaimable = softL3ContactMarketingClaimable(meshArtifact);
  const honesty = marketingClaimable
    ? "Soft L3 contact Pass — remaster CRM cycle + dual-device contact L2"
    : readiness.honesty;

  return (
    <aside
      className={`soft-l3-contact-readiness soft-l3-contact-readiness--${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-testid="soft-l3-contact-readiness"
      data-lab-soak-panel="true"
      data-obscur-visual={`fp1 ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-contact-claimable={readiness.contactClaimable ? "true" : "false"}
      data-marketing-claimable={marketingClaimable ? "true" : "false"}
      data-contact-mesh-l2={meshArtifact && input.contactDualDeviceL2Pass ? "met" : "owed"}
    >
      <h3 data-testid="soft-l3-contact-readiness-title">Soft L3 contact readiness</h3>
      <Button
        type="button"
        size="sm"
        variant="outline"
        data-testid="soft-l3-contact-readiness-refresh"
        onClick={() => {
          setRefreshTick((n) => n + 1);
          setStatus("Readiness refreshed · Soft L3 invent not claimed · ≠ PWA Requests invent");
        }}
      >
        Refresh readiness
      </Button>
      <p className="muted" data-testid="soft-l3-contact-readiness-honesty">
        {honesty}
      </p>
      <p className="muted" data-testid="soft-l3-contact-readiness-summary">
        {readiness.metCount} met · {readiness.owedCount} owed
        {marketingClaimable ? " · Soft L3 contact Pass" : " · Soft L3 invent not claimed here"}
      </p>
      <ul className="soft-l3-contact-criteria">
        {readiness.criteria.map((row) => (
          <li
            key={row.id}
            data-testid="soft-l3-contact-criterion"
            data-criterion={row.id}
            data-state={row.state}
          >
            <strong data-testid="soft-l3-contact-criterion-label">{row.label}</strong>
            <span className="muted" data-testid="soft-l3-contact-criterion-detail">
              {" "}· {row.state} · {row.detail}
            </span>
          </li>
        ))}
      </ul>
      {status ? (
        <p className="muted" data-testid="soft-l3-contact-readiness-status">{status}</p>
      ) : null}
    </aside>
  );
}
