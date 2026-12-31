import { useState } from "react";
import { Button } from "@dweb/ui-kit/button";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import {
  continuityLiveL3MarketingClaimable,
  type ContinuityLiveRestoreL3Artifact,
} from "./continuity-live-restore-l3";
import {
  evaluateContinuityLiveRestoreL3Readiness,
  remasterContinuityLiveRestoreL3ReadinessInput,
  remasterContinuityLiveRestoreL3ReadinessInputFromArtifact,
  type ContinuityLiveRestoreL3ReadinessInput,
} from "./continuity-live-restore-l3-readiness";
import { readContinuityLiveRestoreL3ArtifactFromWindow } from "./continuity-live-restore-l3-window";

/**
 * M4b / Wave 14 — Continuity live restore L3 readiness · pb8v1 soak densify.
 * ≠ Continuity Pass invent · ≠ live delta invent · ≠ MainShell.
 */

export type ContinuityLiveRestoreL3ReadinessPanelProps = Readonly<{
  input?: ContinuityLiveRestoreL3ReadinessInput;
  artifact?: ContinuityLiveRestoreL3Artifact | null;
}>;

export function ContinuityLiveRestoreL3ReadinessPanel(
  props: ContinuityLiveRestoreL3ReadinessPanelProps,
) {
  const [refreshTick, setRefreshTick] = useState(0);
  const [status, setStatus] = useState<string | null>(null);
  void refreshTick;

  const artifact = props.artifact !== undefined
    ? props.artifact
    : readContinuityLiveRestoreL3ArtifactFromWindow();
  const input = props.input ?? (
    artifact
      ? remasterContinuityLiveRestoreL3ReadinessInputFromArtifact(artifact)
      : remasterContinuityLiveRestoreL3ReadinessInput()
  );
  const readiness = evaluateContinuityLiveRestoreL3Readiness(input);
  const marketingClaimable = continuityLiveL3MarketingClaimable(artifact);
  const honesty = marketingClaimable
    ? "M4b live restore L3 Pass — Tauri dual-profile file+M4"
    : readiness.honesty;

  return (
    <aside
      className={`continuity-live-restore-l3-readiness continuity-live-restore-l3-readiness--${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-testid="continuity-live-restore-l3-readiness"
      data-lab-soak-panel="true"
      data-obscur-visual={`hfr3 ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-live-l3-ready={readiness.liveL3Ready ? "true" : "false"}
      data-marketing-claimable={marketingClaimable ? "true" : "false"}
      data-live-restore-l3={input.liveRestoreL3Pass ? "met" : "owed"}
    >
      <h3 data-testid="continuity-live-restore-l3-readiness-title">
        Continuity live restore L3 readiness
      </h3>
      <Button
        type="button"
        size="sm"
        variant="outline"
        data-testid="continuity-live-restore-l3-readiness-refresh"
        onClick={() => {
          setRefreshTick((n) => n + 1);
          setStatus("Readiness refreshed · M4b L3 invent not claimed · live delta invent not claimed");
        }}
      >
        Refresh readiness
      </Button>
      <p className="muted" data-testid="continuity-live-restore-l3-readiness-honesty">
        {honesty}
      </p>
      <p className="muted" data-testid="continuity-live-restore-l3-readiness-summary">
        {readiness.metCount} met · {readiness.owedCount} owed
        {marketingClaimable ? " · M4b L3 Pass" : " · M4b L3 invent not claimed here"}
      </p>
      <ul className="continuity-live-restore-l3-criteria">
        {readiness.criteria.map((row) => (
          <li
            key={row.id}
            data-testid="continuity-live-restore-l3-criterion"
            data-criterion={row.id}
            data-state={row.state}
          >
            <strong data-testid="continuity-live-restore-l3-criterion-label">{row.label}</strong>
            <span className="muted" data-testid="continuity-live-restore-l3-criterion-detail">
              {" "}· {row.state} · {row.detail}
            </span>
          </li>
        ))}
      </ul>
      {status ? (
        <p className="muted" data-testid="continuity-live-restore-l3-readiness-status">{status}</p>
      ) : null}
    </aside>
  );
}
