/**
 * U-demo / D1 / D1.1–D1.8 — Settings honesty for demo face + packaged demo + cold-run lab.
 * GA10b — limitations / freshness honesty panel nested (≠ invent Pass).
 */

import { evaluateRemasterDemoFace } from "./remaster-demo-face";
import {
  evaluatePackagedDemoReadiness,
  remasterPackagedDemoReadinessInput,
} from "./packaged-demo-readiness";
import {
  evaluateOperatorColdRun,
  remasterOperatorColdRunInput,
} from "./operator-cold-run";
import {
  GA10_PACKAGED_EVIDENCE_READY,
  GA10_PACKAGED_FRESHNESS_GREEN,
} from "../ga10-packaged-stranger-cold-run";
import { Ga10LimitationsHonestyPanel } from "./Ga10LimitationsHonestyPanel";

export type DemoFaceHonestyPanelProps = Readonly<{
  demoFace?: boolean;
}>;

export function DemoFaceHonestyPanel(props: DemoFaceHonestyPanelProps) {
  const state = evaluateRemasterDemoFace(
    props.demoFace === undefined ? undefined : { demoFace: props.demoFace },
  );
  const demoReadiness = evaluatePackagedDemoReadiness(
    remasterPackagedDemoReadinessInput({
      demoFaceDefaultOn: state.demoFace,
    }),
  );
  const met = (id: string): boolean => demoReadiness.criteria.some(
    (row) => row.id === id && row.state === "met",
  );
  const coldRun = evaluateOperatorColdRun(
    remasterOperatorColdRunInput({
      demoFaceOn: state.demoFace,
      coreOpsReady: demoReadiness.coreOpsReady,
      groupsConferenceSfuOk: met("groups_conference_sfu_wire"),
      filesFetchByHashOk: met("files_fetch_by_hash"),
      filesOfferByHashOk: met("files_offer_by_hash"),
      groupsMultipartyPeerVisibilityOk: met("groups_multiparty_peer_visibility"),
      groupsConferenceRosterOk: met("groups_conference_roster"),
      groupsConferenceEndOk: met("groups_conference_end"),
      groupsConferenceRestartOk: met("groups_conference_restart"),
      groupsConferenceLeaveMemberOk: met("groups_conference_leave_member"),
      quarantineExportConsentOk: met("quarantine_export_consent"),
      quarantineSendPointerOk: met("quarantine_send_pointer"),
      quarantineReceivePointerOk: met("quarantine_receive_pointer"),
      quarantineReceiveFetchHandoffOk: met("quarantine_receive_fetch_handoff"),
    }),
  );

  return (
    <>
      <aside
        className="demo-face-honesty-panel"
        data-testid="demo-face-honesty-panel"
        data-lab-soak-panel="true"
        data-obscur-visual="hfr1"
        data-demo-face-active={state.demoFace ? "true" : "false"}
        data-copy-chrome-visible={state.copyChromeVisible ? "true" : "false"}
        data-packaged-demo-claimable="false"
        data-core-ops-demo-ready={demoReadiness.coreOpsReady ? "true" : "false"}
        data-operator-cold-run-lab={coldRun.labReady ? "true" : "false"}
      >
        <h3 data-testid="demo-face-honesty-title">Demo face</h3>
        <p className="muted" data-testid="demo-face-honesty-copy-line">
          {state.honesty}
        </p>
        <p className="muted" data-testid="packaged-demo-readiness-copy">
          {demoReadiness.honesty}
        </p>
        <p className="muted" data-testid="operator-cold-run-honesty">
          {coldRun.honesty}
        </p>
      </aside>
      <Ga10LimitationsHonestyPanel
        packagedExeFresh={GA10_PACKAGED_FRESHNESS_GREEN}
        packagedEvidenceReady={GA10_PACKAGED_EVIDENCE_READY}
      />
    </>
  );
}
