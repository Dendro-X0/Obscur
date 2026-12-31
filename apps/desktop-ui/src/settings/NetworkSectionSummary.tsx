/**
 * PD2 / HFR25 / SNF1 — Network section stranger summary (mode + counts).
 * SNF1: status strip (not nested card) inside the Relay frame.
 * Invent laundry soaked · Relays ≠ live mesh · ≠ Tor Verified · ≠ Soft L3 invent.
 */

import type { RelayConfigMode } from "./relay-config-mode";
import { HUMAN_FIRST_HFR25_STAMP } from "../human-first-remaster-hfr25";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import { SETTINGS_NETWORK_FLUSH_SNF1_STAMP } from "./settings-network-flush-snf1";

export type NetworkSectionSummaryProps = Readonly<{
  mode: RelayConfigMode;
  localRelayCount: number;
  kernelRelayCount: number | null;
}>;

export function NetworkSectionSummary(props: NetworkSectionSummaryProps) {
  const modeLabel = props.mode === "advanced" ? "Advanced" : "Basic";
  const kernelLabel = props.kernelRelayCount === null
    ? "kernel unread"
    : `${props.kernelRelayCount} kernel`;

  return (
    <aside
      className={`network-section-summary network-section-summary--pb8v1 network-section-summary--${SETTINGS_NETWORK_FLUSH_SNF1_STAMP}`}
      data-testid="network-section-summary"
      data-mode={props.mode}
      data-obscur-visual={`${HUMAN_FIRST_HFR25_STAMP} ${PRE_BETA8_VISUAL_PORT_STAMP} ${SETTINGS_NETWORK_FLUSH_SNF1_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-snf1={SETTINGS_NETWORK_FLUSH_SNF1_STAMP}
    >
      <p data-testid="network-section-summary-line">
        {modeLabel} · {props.localRelayCount} local · {kernelLabel}
      </p>
      <p className="muted" data-testid="network-section-summary-lede">
        Relays saved on this device for Continuity export.
      </p>
      <p
        className="muted"
        data-testid="network-section-summary-honesty"
        data-lab-soak-panel="true"
      >
        Local relay residue only · ≠ live mesh · ≠ Tor Verified · Soft L3 invent not claimed.
      </p>
    </aside>
  );
}
