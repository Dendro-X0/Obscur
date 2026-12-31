/**
 * D1.1 / D1.2 / D1.3 / D1.4 / D1.5 / D1.6 / D1.7 / D1.8 / D1.9 / D1.10 / D1.11 / D1.12 / D1.13 / D1.14 / D1.15 / D1.16 / D1.17 / D1.18 / D1.19 / D1.20 / D1.21 / D1.22 / D1.23 / D1.24 / D1.25 / D1.26 / D1.27 — operator cold-run L1 (checklist + lab soak).
 * Lab soak forces operatorReleaseExePass false · product remaster defaults true after #2087.
 */

import { runGroupsMultipartyPeerVisibilitySoak } from "../groups/groups-multiparty-peer-visibility";
import { runFilesFetchByHashLabSoak } from "../private-trust/remaster-cas-fetch-by-hash";
import { runFilesOfferByHashLabSoak } from "../private-trust/remaster-cas-offer-by-hash";
import { runRemasterFileTransferWireSoak } from "../private-trust/remaster-file-transfer-wire";
import { runQuarantineExportConsentLabSoak } from "../quarantine/quarantine-export-consent-prove";
import { runQuarantineReceiveFetchDiscardLabSoak } from "../quarantine/quarantine-receive-fetch-discard-lab-prove";
import { runQuarantineReceiveFetchDiscardRefuseExportLabSoak } from "../quarantine/quarantine-receive-fetch-discard-refuse-export-lab-prove";
import { runQuarantineReceiveFetchDiscardRefuseDiscardLabSoak } from "../quarantine/quarantine-receive-fetch-discard-refuse-discard-lab-prove";
import { runQuarantineReceiveFetchDiscardRefuseListLabSoak } from "../quarantine/quarantine-receive-fetch-discard-refuse-list-lab-prove";
import { runQuarantineReceiveFetchDiscardRefusePreviewExportLabSoak } from "../quarantine/quarantine-receive-fetch-discard-refuse-preview-export-lab-prove";
import { runQuarantineReceiveFetchDiscardRefusePreviewExportListLabSoak } from "../quarantine/quarantine-receive-fetch-discard-refuse-preview-export-list-lab-prove";
import { runQuarantineReceiveFetchDiscardRefusePreviewExportListFetchLabSoak } from "../quarantine/quarantine-receive-fetch-discard-refuse-preview-export-list-fetch-lab-prove";
import { runQuarantineReceiveFetchDiscardRefusePreviewExportListFetchDiscardLabSoak } from "../quarantine/quarantine-receive-fetch-discard-refuse-preview-export-list-fetch-discard-lab-prove";
import { runQuarantineReceiveFetchDiscardRefuseAllThenReReceiveLabSoak } from "../quarantine/quarantine-receive-fetch-discard-refuse-all-then-re-receive-lab-prove";
import { runQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardLabSoak } from "../quarantine/quarantine-receive-fetch-discard-refuse-all-then-re-receive-then-discard-lab-prove";
import { runQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewLabSoak } from "../quarantine/quarantine-receive-fetch-discard-refuse-all-then-re-receive-then-discard-refuse-preview-lab-prove";
import { runQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportLabSoak } from "../quarantine/quarantine-receive-fetch-discard-refuse-all-then-re-receive-then-discard-refuse-preview-export-lab-prove";
import { runQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListLabSoak } from "../quarantine/quarantine-receive-fetch-discard-refuse-all-then-re-receive-then-discard-refuse-preview-export-list-lab-prove";
import { runQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListFetchLabSoak } from "../quarantine/quarantine-receive-fetch-discard-refuse-all-then-re-receive-then-discard-refuse-preview-export-list-fetch-lab-prove";
import { runQuarantineReceiveFetchDiscardRefuseFetchLabSoak } from "../quarantine/quarantine-receive-fetch-discard-refuse-fetch-lab-prove";
import { runQuarantineReceiveFetchDiscardRefusePreviewLabSoak } from "../quarantine/quarantine-receive-fetch-discard-refuse-preview-lab-prove";
import { runQuarantineReceiveFetchExportLabSoak } from "../quarantine/quarantine-receive-fetch-export-lab-prove";
import { runQuarantineReceiveFetchHandoffLabSoak } from "../quarantine/quarantine-receive-fetch-handoff-prove";
import { runQuarantineReceiveFetchLabSoak } from "../quarantine/quarantine-receive-fetch-lab-prove";
import { runQuarantineReceiveFetchPreviewLabSoak } from "../quarantine/quarantine-receive-fetch-preview-lab-prove";
import { runQuarantineReceivePointerLabSoak } from "../quarantine/quarantine-receive-pointer-prove";
import { runQuarantineSendPointerLabSoak } from "../quarantine/quarantine-send-pointer-prove";
import { createLabTorPorts } from "../tor/lab-tor-ports";
import { normalizeBridgeLines } from "../tor/tor-bridges";
import { runGroupsConferenceSfuAttachSoak } from "../voice/conference-from-group-sfu";
import { runGroupsConferenceEndSoak } from "../voice/groups-conference-end";
import { runGroupsConferenceEndedRefuseSoak } from "../voice/groups-conference-ended-refuse";
import { runGroupsConferenceFullRefuseSoak } from "../voice/groups-conference-full-refuse";
import { runGroupsConferenceJoinMemberSoak } from "../voice/groups-conference-join-member";
import { runGroupsConferenceLastLeaveEndSoak } from "../voice/groups-conference-last-leave-end";
import { runGroupsConferenceJoinAfterLeaveAfterRestartAfterLastLeaveSoak } from "../voice/groups-conference-join-after-leave-after-restart-after-last-leave";
import { runGroupsConferenceEndedRefuseAfterRestartAfterLastLeaveSoak } from "../voice/groups-conference-ended-refuse-after-restart-after-last-leave";
import { runGroupsConferenceLastLeaveEndAfterRestartAfterLastLeaveSoak } from "../voice/groups-conference-last-leave-end-after-restart-after-last-leave";
import { runGroupsConferenceRestartAfterLastLeaveEndAfterRestartAfterLastLeaveSoak } from "../voice/groups-conference-restart-after-last-leave-end-after-restart-after-last-leave";
import { runGroupsConferenceLeaveAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveSoak } from "../voice/groups-conference-leave-after-restart-after-last-leave-end-after-restart-after-last-leave";
import { runGroupsConferenceJoinAfterLeaveAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveSoak } from "../voice/groups-conference-join-after-leave-after-restart-after-last-leave-end-after-restart-after-last-leave";
import { runGroupsConferenceLeaveRejoinAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveSoak } from "../voice/groups-conference-leave-rejoin-after-restart-after-last-leave-end-after-restart-after-last-leave";
import { runGroupsConferenceFullRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveSoak } from "../voice/groups-conference-full-refuse-after-restart-after-last-leave-end-after-restart-after-last-leave";
import { runGroupsConferenceEndedRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveSoak } from "../voice/groups-conference-ended-refuse-after-restart-after-last-leave-end-after-restart-after-last-leave";
import { runGroupsConferenceLastLeaveEndAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveSoak } from "../voice/groups-conference-last-leave-end-after-restart-after-last-leave-end-after-restart-after-last-leave";
import { runGroupsConferenceFullRefuseAfterRestartAfterLastLeaveSoak } from "../voice/groups-conference-full-refuse-after-restart-after-last-leave";
import { runGroupsConferenceLeaveRejoinAfterRestartAfterLastLeaveSoak } from "../voice/groups-conference-leave-rejoin-after-restart-after-last-leave";
import { runGroupsConferenceLeaveAfterRestartAfterLastLeaveSoak } from "../voice/groups-conference-leave-after-restart-after-last-leave";
import { runGroupsConferenceRestartAfterLastLeaveSoak } from "../voice/groups-conference-restart-after-last-leave";
import { runGroupsConferenceLeaveMemberSoak } from "../voice/groups-conference-leave-member";
import { runGroupsConferenceLeaveRejoinSoak } from "../voice/groups-conference-leave-rejoin";
import { runGroupsConferenceRestartSoak } from "../voice/groups-conference-restart";
import { runGroupsConferenceRosterSoak } from "../voice/groups-conference-roster";
import { evaluateRemasterDemoFace } from "./remaster-demo-face";
import {
  evaluatePackagedDemoReadiness,
  remasterPackagedDemoReadinessInput,
} from "./packaged-demo-readiness";

export type OperatorColdRunCriterionId =
  | "demo_face_on"
  | "core_ops_ready"
  | "bridges_config_ok"
  | "file_transfer_lab_ok"
  | "groups_conference_sfu_ok"
  | "files_fetch_by_hash_ok"
  | "files_offer_by_hash_ok"
  | "groups_multiparty_peer_visibility_ok"
  | "groups_conference_roster_ok"
  | "groups_conference_end_ok"
  | "groups_conference_restart_ok"
  | "groups_conference_leave_member_ok"
  | "groups_conference_join_member_ok"
  | "groups_conference_leave_rejoin_ok"
  | "groups_conference_full_refuse_ok"
  | "groups_conference_ended_refuse_ok"
  | "groups_conference_last_leave_end_ok"
  | "groups_conference_restart_after_last_leave_ok"
  | "groups_conference_leave_after_restart_after_last_leave_ok"
  | "groups_conference_join_after_leave_after_restart_after_last_leave_ok"
  | "groups_conference_leave_rejoin_after_restart_after_last_leave_ok"
  | "groups_conference_full_refuse_after_restart_after_last_leave_ok"
  | "groups_conference_ended_refuse_after_restart_after_last_leave_ok"
  | "groups_conference_last_leave_end_after_restart_after_last_leave_ok"
  | "groups_conference_restart_after_last_leave_end_after_restart_after_last_leave_ok"
  | "groups_conference_leave_after_restart_after_last_leave_end_after_restart_after_last_leave_ok"
  | "groups_conference_join_after_leave_after_restart_after_last_leave_end_after_restart_after_last_leave_ok"
  | "groups_conference_leave_rejoin_after_restart_after_last_leave_end_after_restart_after_last_leave_ok"
  | "groups_conference_full_refuse_after_restart_after_last_leave_end_after_restart_after_last_leave_ok"
  | "groups_conference_ended_refuse_after_restart_after_last_leave_end_after_restart_after_last_leave_ok"
  | "groups_conference_last_leave_end_after_restart_after_last_leave_end_after_restart_after_last_leave_ok"
  | "quarantine_export_consent_ok"
  | "quarantine_send_pointer_ok"
  | "quarantine_receive_pointer_ok"
  | "quarantine_receive_fetch_handoff_ok"
  | "quarantine_receive_fetch_lab_ok"
  | "quarantine_receive_fetch_export_lab_ok"
  | "quarantine_receive_fetch_preview_lab_ok"
  | "quarantine_receive_fetch_discard_lab_ok"
  | "quarantine_receive_fetch_discard_refuse_preview_lab_ok"
  | "quarantine_receive_fetch_discard_refuse_export_lab_ok"
  | "quarantine_receive_fetch_discard_refuse_fetch_lab_ok"
  | "quarantine_receive_fetch_discard_refuse_discard_lab_ok"
  | "quarantine_receive_fetch_discard_refuse_list_lab_ok"
  | "quarantine_receive_fetch_discard_refuse_preview_export_lab_ok"
  | "quarantine_receive_fetch_discard_refuse_preview_export_list_lab_ok"
  | "quarantine_receive_fetch_discard_refuse_preview_export_list_fetch_lab_ok"
  | "quarantine_receive_fetch_discard_refuse_preview_export_list_fetch_discard_lab_ok"
  | "quarantine_receive_fetch_discard_refuse_all_then_re_receive_lab_ok"
  | "quarantine_receive_fetch_discard_refuse_all_then_re_receive_then_discard_lab_ok"
  | "quarantine_receive_fetch_discard_refuse_all_then_re_receive_then_discard_refuse_preview_lab_ok"
  | "quarantine_receive_fetch_discard_refuse_all_then_re_receive_then_discard_refuse_preview_export_lab_ok"
  | "quarantine_receive_fetch_discard_refuse_all_then_re_receive_then_discard_refuse_preview_export_list_lab_ok"
  | "quarantine_receive_fetch_discard_refuse_all_then_re_receive_then_discard_refuse_preview_export_list_fetch_lab_ok"
  | "pass_flags_false"
  | "tor_dht_unsupported_honesty"
  | "operator_release_exe_smoke";

export type OperatorColdRunCriterion = Readonly<{
  id: OperatorColdRunCriterionId;
  label: string;
  state: "met" | "owed";
  detail: string;
}>;

export type OperatorColdRunInput = Readonly<{
  demoFaceOn: boolean;
  coreOpsReady: boolean;
  bridgesConfigOk: boolean;
  fileTransferLabOk: boolean;
  /** D1.2 — Groups→conference→SFU lab soak ok. */
  groupsConferenceSfuOk: boolean;
  /** D1.3 — Files Fetch-by-hash lab soak ok. */
  filesFetchByHashOk: boolean;
  /** D1.4 — Files Offer-by-hash lab soak ok. */
  filesOfferByHashOk: boolean;
  /** D1.3 — Groups multiparty peer-visibility lab soak ok. */
  groupsMultipartyPeerVisibilityOk: boolean;
  /** D1.5 — Groups conference roster lab soak ok. */
  groupsConferenceRosterOk: boolean;
  /** D1.6 — Groups conference end lab soak ok. */
  groupsConferenceEndOk: boolean;
  /** D1.7 — Groups conference restart-after-end lab soak ok. */
  groupsConferenceRestartOk: boolean;
  /** D1.8 — Groups conference leave-member lab soak ok. */
  groupsConferenceLeaveMemberOk: boolean;
  /** D1.9 — Groups conference join-member lab soak ok. */
  groupsConferenceJoinMemberOk: boolean;
  /** D1.10 — Groups conference leave→rejoin lab soak ok. */
  groupsConferenceLeaveRejoinOk: boolean;
  /** D1.11 — Groups conference full-room refuse lab soak ok. */
  groupsConferenceFullRefuseOk: boolean;
  /** D1.12 — Groups conference ended-room refuse lab soak ok. */
  groupsConferenceEndedRefuseOk: boolean;
  /** D1.13 — Groups conference last-leave ends lab soak ok. */
  groupsConferenceLastLeaveEndOk: boolean;
  /** D1.14 — Groups conference restart after last-leave lab soak ok. */
  groupsConferenceRestartAfterLastLeaveOk: boolean;
  /** D1.15 — Groups conference leave after restart-after-last-leave lab soak ok. */
  groupsConferenceLeaveAfterRestartAfterLastLeaveOk: boolean;
  /** D1.16 — Groups conference join after leave-after-restart-after-last-leave lab soak ok. */
  groupsConferenceJoinAfterLeaveAfterRestartAfterLastLeaveOk: boolean;
  /** D1.17 — Groups conference leave→rejoin after restart-after-last-leave lab soak ok. */
  groupsConferenceLeaveRejoinAfterRestartAfterLastLeaveOk: boolean;
  /** D1.18 — Groups conference full-refuse after restart-after-last-leave lab soak ok. */
  groupsConferenceFullRefuseAfterRestartAfterLastLeaveOk: boolean;
  /** D1.19 — Groups conference ended-refuse after restart-after-last-leave lab soak ok. */
  groupsConferenceEndedRefuseAfterRestartAfterLastLeaveOk: boolean;
  /** D1.20 — Groups conference last-leave-end after restart-after-last-leave lab soak ok. */
  groupsConferenceLastLeaveEndAfterRestartAfterLastLeaveOk: boolean;
  /** D1.21 — Groups conference restart after last-leave-end after restart-after-last-leave lab soak ok. */
  groupsConferenceRestartAfterLastLeaveEndAfterRestartAfterLastLeaveOk: boolean;
  /** D1.22 — Groups conference leave after restart-after-last-leave-end-after-restart-after-last-leave lab soak ok. */
  groupsConferenceLeaveAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveOk: boolean;
  /** D1.23 — Groups conference join after leave-after-restart-after-last-leave-end-after-restart-after-last-leave lab soak ok. */
  groupsConferenceJoinAfterLeaveAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveOk: boolean;
  /** D1.24 — Groups conference leave→rejoin after restart-after-last-leave-end-after-restart-after-last-leave lab soak ok. */
  groupsConferenceLeaveRejoinAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveOk: boolean;
  /** D1.25 — Groups conference full-refuse after restart-after-last-leave-end-after-restart-after-last-leave lab soak ok. */
  groupsConferenceFullRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveOk: boolean;
  /** D1.26 — Groups conference ended-refuse after restart-after-last-leave-end-after-restart-after-last-leave lab soak ok. */
  groupsConferenceEndedRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveOk: boolean;
  /** D1.27 — Groups conference last-leave-end after restart-after-last-leave-end-after-restart-after-last-leave lab soak ok. */
  groupsConferenceLastLeaveEndAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveOk: boolean;
  /** D1.5 — Quarantine export-consent lab soak ok. */
  quarantineExportConsentOk: boolean;
  /** D1.6 — Quarantine send-pointer lab soak ok. */
  quarantineSendPointerOk: boolean;
  /** D1.7 — Quarantine receive-pointer lab soak ok. */
  quarantineReceivePointerOk: boolean;
  /** D1.8 — Quarantine receive→fetch-hash handoff lab soak ok. */
  quarantineReceiveFetchHandoffOk: boolean;
  /** D1.9 — Quarantine receive→fetch lab soak ok. */
  quarantineReceiveFetchLabOk: boolean;
  /** D1.10 — Quarantine receive→fetch→export lab soak ok. */
  quarantineReceiveFetchExportLabOk: boolean;
  /** D1.11 — Quarantine receive→fetch→preview lab soak ok. */
  quarantineReceiveFetchPreviewLabOk: boolean;
  /** D1.12 — Quarantine receive→fetch→discard lab soak ok. */
  quarantineReceiveFetchDiscardLabOk: boolean;
  /** D1.13 — Quarantine receive→fetch→discard→refuse-preview lab soak ok. */
  quarantineReceiveFetchDiscardRefusePreviewLabOk: boolean;
  /** D1.14 — Quarantine receive→fetch→discard→refuse-export lab soak ok. */
  quarantineReceiveFetchDiscardRefuseExportLabOk: boolean;
  /** D1.15 — Quarantine receive→fetch→discard→refuse-fetch lab soak ok. */
  quarantineReceiveFetchDiscardRefuseFetchLabOk: boolean;
  /** D1.16 — Quarantine receive→fetch→discard→refuse-discard lab soak ok. */
  quarantineReceiveFetchDiscardRefuseDiscardLabOk: boolean;
  /** D1.17 — Quarantine receive→fetch→discard→refuse-list lab soak ok. */
  quarantineReceiveFetchDiscardRefuseListLabOk: boolean;
  /** D1.18 — Quarantine receive→fetch→discard→refuse-preview+export lab soak ok. */
  quarantineReceiveFetchDiscardRefusePreviewExportLabOk: boolean;
  /** D1.19 — Quarantine receive→fetch→discard→refuse-preview+export+list lab soak ok. */
  quarantineReceiveFetchDiscardRefusePreviewExportListLabOk: boolean;
  /** D1.20 — Quarantine receive→fetch→discard→refuse-preview+export+list+fetch lab soak ok. */
  quarantineReceiveFetchDiscardRefusePreviewExportListFetchLabOk: boolean;
  /** D1.21 — Quarantine receive→fetch→discard→refuse-preview+export+list+fetch+discard lab soak ok. */
  quarantineReceiveFetchDiscardRefusePreviewExportListFetchDiscardLabOk: boolean;
  /** D1.22 — Quarantine receive→fetch→discard→refuse-all then re-receive lab soak ok. */
  quarantineReceiveFetchDiscardRefuseAllThenReReceiveLabOk: boolean;
  /** D1.23 — Quarantine receive→fetch→discard→refuse-all then re-receive then discard lab soak ok. */
  quarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardLabOk: boolean;
  /** D1.24 — Quarantine receive→fetch→discard→refuse-all then re-receive then discard→refuse-preview lab soak ok. */
  quarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewLabOk: boolean;
  /** D1.25 — Quarantine receive→fetch→discard→refuse-all then re-receive then discard→refuse-preview+export lab soak ok. */
  quarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportLabOk: boolean;
  /** D1.26 — Quarantine receive→fetch→discard→refuse-all then re-receive then discard→refuse-preview+export+list lab soak ok. */
  quarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListLabOk: boolean;
  /** D1.27 — Quarantine receive→fetch→discard→refuse-all then re-receive then discard→refuse-preview+export+list+fetch lab soak ok. */
  quarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListFetchLabOk: boolean;
  productionDhtPass: boolean;
  sfuVideoClaimable: boolean;
  multipartySyncClaimable: boolean;
  torDhtUnsupportedHonesty: boolean;
  /** #2086/#2087 — release-exe Operator §1–2. Lab soak must force false. */
  operatorReleaseExePass: boolean;
}>;

export type OperatorColdRunEvaluation = Readonly<{
  version: 1;
  /** True only when labReady + operatorReleaseExePass (#2087). */
  packagedDemoClaimable: boolean;
  /** True only when labReady + operatorReleaseExePass (#2087). */
  operatorColdRunPass: boolean;
  labReady: boolean;
  metCount: number;
  owedCount: number;
  criteria: ReadonlyArray<OperatorColdRunCriterion>;
  honesty: string;
}>;

export const remasterOperatorColdRunInput = (
  overrides?: Partial<OperatorColdRunInput>,
): OperatorColdRunInput => ({
  demoFaceOn: true,
  coreOpsReady: true,
  bridgesConfigOk: true,
  fileTransferLabOk: true,
  groupsConferenceSfuOk: true,
  filesFetchByHashOk: true,
  filesOfferByHashOk: true,
  groupsMultipartyPeerVisibilityOk: true,
  groupsConferenceRosterOk: true,
  groupsConferenceEndOk: true,
  groupsConferenceRestartOk: true,
  groupsConferenceLeaveMemberOk: true,
  groupsConferenceJoinMemberOk: true,
  groupsConferenceLeaveRejoinOk: true,
  groupsConferenceFullRefuseOk: true,
  groupsConferenceEndedRefuseOk: true,
  groupsConferenceLastLeaveEndOk: true,
  groupsConferenceRestartAfterLastLeaveOk: true,
  groupsConferenceLeaveAfterRestartAfterLastLeaveOk: true,
  groupsConferenceJoinAfterLeaveAfterRestartAfterLastLeaveOk: true,
  groupsConferenceLeaveRejoinAfterRestartAfterLastLeaveOk: true,
  groupsConferenceFullRefuseAfterRestartAfterLastLeaveOk: true,
  groupsConferenceEndedRefuseAfterRestartAfterLastLeaveOk: true,
  groupsConferenceLastLeaveEndAfterRestartAfterLastLeaveOk: true,
  groupsConferenceRestartAfterLastLeaveEndAfterRestartAfterLastLeaveOk: true,
  groupsConferenceLeaveAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveOk: true,
  groupsConferenceJoinAfterLeaveAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveOk: true,
  groupsConferenceLeaveRejoinAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveOk: true,
  groupsConferenceFullRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveOk: true,
  groupsConferenceEndedRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveOk: true,
  groupsConferenceLastLeaveEndAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveOk: true,
  quarantineExportConsentOk: true,
  quarantineSendPointerOk: true,
  quarantineReceivePointerOk: true,
  quarantineReceiveFetchHandoffOk: true,
  quarantineReceiveFetchLabOk: true,
  quarantineReceiveFetchExportLabOk: true,
  quarantineReceiveFetchPreviewLabOk: true,
  quarantineReceiveFetchDiscardLabOk: true,
  quarantineReceiveFetchDiscardRefusePreviewLabOk: true,
  quarantineReceiveFetchDiscardRefuseExportLabOk: true,
  quarantineReceiveFetchDiscardRefuseFetchLabOk: true,
  quarantineReceiveFetchDiscardRefuseDiscardLabOk: true,
  quarantineReceiveFetchDiscardRefuseListLabOk: true,
  quarantineReceiveFetchDiscardRefusePreviewExportLabOk: true,
  quarantineReceiveFetchDiscardRefusePreviewExportListLabOk: true,
  quarantineReceiveFetchDiscardRefusePreviewExportListFetchLabOk: true,
  quarantineReceiveFetchDiscardRefusePreviewExportListFetchDiscardLabOk: true,
  quarantineReceiveFetchDiscardRefuseAllThenReReceiveLabOk: true,
  quarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardLabOk: true,
  quarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewLabOk: true,
  quarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportLabOk: true,
  quarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListLabOk: true,
  quarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListFetchLabOk: true,
  productionDhtPass: false,
  sfuVideoClaimable: false,
  multipartySyncClaimable: false,
  torDhtUnsupportedHonesty: true,
  /** Named ask #2087 after release-exe Operator §1–2 (#2086). */
  operatorReleaseExePass: true,
  ...overrides,
});

export const evaluateOperatorColdRun = (
  input: OperatorColdRunInput,
): OperatorColdRunEvaluation => {
  const passFlagsFalse = input.productionDhtPass === false
    && input.sfuVideoClaimable === false
    && input.multipartySyncClaimable === false;

  const criteria: OperatorColdRunCriterion[] = [
    {
      id: "demo_face_on",
      label: "Demo face on",
      state: input.demoFaceOn ? "met" : "owed",
      detail: input.demoFaceOn
        ? "Copy chrome hidden for stranger face"
        : "Demo face off — cold-run cluttered",
    },
    {
      id: "core_ops_ready",
      label: "D1–D1.8 core-ops readiness",
      state: input.coreOpsReady ? "met" : "owed",
      detail: input.coreOpsReady
        ? "verify:demo-ladder criteria met · Pass not claimed"
        : "D1 readiness owed",
    },
    {
      id: "bridges_config_ok",
      label: "Tor bridges config (R6e)",
      state: input.bridgesConfigOk ? "met" : "owed",
      detail: input.bridgesConfigOk
        ? "Bridges store/normalize ok · Tor Verified not claimed"
        : "Bridges config owed",
    },
    {
      id: "file_transfer_lab_ok",
      label: "File transfer lab wire",
      state: input.fileTransferLabOk ? "met" : "owed",
      detail: input.fileTransferLabOk
        ? "Memory CAS fetch ok · production DHT unsupported"
        : "File transfer lab soak owed",
    },
    {
      id: "groups_conference_sfu_ok",
      label: "Groups→conference→SFU (R5o)",
      state: input.groupsConferenceSfuOk ? "met" : "owed",
      detail: input.groupsConferenceSfuOk
        ? "Lab attach ready · SFU video Pass not claimed"
        : "Groups conference→SFU soak owed",
    },
    {
      id: "files_fetch_by_hash_ok",
      label: "Files Fetch-by-hash (G4d)",
      state: input.filesFetchByHashOk ? "met" : "owed",
      detail: input.filesFetchByHashOk
        ? "Hash fetch lab ready · productionDhtPass false"
        : "Files Fetch-by-hash soak owed",
    },
    {
      id: "files_offer_by_hash_ok",
      label: "Files Offer-by-hash (G4e)",
      state: input.filesOfferByHashOk ? "met" : "owed",
      detail: input.filesOfferByHashOk
        ? "Hash offer lab ready · productionDhtPass false"
        : "Files Offer-by-hash soak owed",
    },
    {
      id: "groups_multiparty_peer_visibility_ok",
      label: "Groups multiparty peer-visibility (R5p)",
      state: input.groupsMultipartyPeerVisibilityOk ? "met" : "owed",
      detail: input.groupsMultipartyPeerVisibilityOk
        ? "Peer visibility lab ready · Pass not claimed"
        : "Groups peer-visibility soak owed",
    },
    {
      id: "groups_conference_roster_ok",
      label: "Groups conference roster (R5q)",
      state: input.groupsConferenceRosterOk ? "met" : "owed",
      detail: input.groupsConferenceRosterOk
        ? "Roster prove lab ready · SFU video Pass not claimed"
        : "Groups conference roster soak owed",
    },
    {
      id: "groups_conference_end_ok",
      label: "Groups conference end (R5r)",
      state: input.groupsConferenceEndOk ? "met" : "owed",
      detail: input.groupsConferenceEndOk
        ? "Conference end lab ready · SFU video Pass not claimed"
        : "Groups conference end soak owed",
    },
    {
      id: "groups_conference_restart_ok",
      label: "Groups conference restart (R5s)",
      state: input.groupsConferenceRestartOk ? "met" : "owed",
      detail: input.groupsConferenceRestartOk
        ? "Conference restart lab ready · SFU video Pass not claimed"
        : "Groups conference restart soak owed",
    },
    {
      id: "groups_conference_leave_member_ok",
      label: "Groups conference leave-member (R5t)",
      state: input.groupsConferenceLeaveMemberOk ? "met" : "owed",
      detail: input.groupsConferenceLeaveMemberOk
        ? "Leave-member lab ready · SFU video Pass not claimed"
        : "Groups conference leave-member soak owed",
    },
    {
      id: "groups_conference_join_member_ok",
      label: "Groups conference join-member (R5u)",
      state: input.groupsConferenceJoinMemberOk ? "met" : "owed",
      detail: input.groupsConferenceJoinMemberOk
        ? "Join-member lab ready · SFU video Pass not claimed"
        : "Groups conference join-member soak owed",
    },
    {
      id: "groups_conference_leave_rejoin_ok",
      label: "Groups conference leave→rejoin (R5v)",
      state: input.groupsConferenceLeaveRejoinOk ? "met" : "owed",
      detail: input.groupsConferenceLeaveRejoinOk
        ? "Leave→rejoin lab ready · SFU video Pass not claimed"
        : "Groups conference leave→rejoin soak owed",
    },
    {
      id: "groups_conference_full_refuse_ok",
      label: "Groups conference full-room refuse (R5w)",
      state: input.groupsConferenceFullRefuseOk ? "met" : "owed",
      detail: input.groupsConferenceFullRefuseOk
        ? "Full-room refuse lab ready · SFU video Pass not claimed"
        : "Groups conference full-room refuse soak owed",
    },
    {
      id: "groups_conference_ended_refuse_ok",
      label: "Groups conference ended-room refuse (R5x)",
      state: input.groupsConferenceEndedRefuseOk ? "met" : "owed",
      detail: input.groupsConferenceEndedRefuseOk
        ? "Ended-room refuse lab ready · SFU video Pass not claimed"
        : "Groups conference ended-room refuse soak owed",
    },
    {
      id: "groups_conference_last_leave_end_ok",
      label: "Groups conference last-leave ends (R5y)",
      state: input.groupsConferenceLastLeaveEndOk ? "met" : "owed",
      detail: input.groupsConferenceLastLeaveEndOk
        ? "Last-leave ends lab ready · SFU video Pass not claimed"
        : "Groups conference last-leave ends soak owed",
    },
    {
      id: "groups_conference_restart_after_last_leave_ok",
      label: "Groups conference restart after last-leave (R5z)",
      state: input.groupsConferenceRestartAfterLastLeaveOk ? "met" : "owed",
      detail: input.groupsConferenceRestartAfterLastLeaveOk
        ? "Restart after last-leave lab ready · SFU video Pass not claimed"
        : "Groups conference restart after last-leave soak owed",
    },
    {
      id: "groups_conference_leave_after_restart_after_last_leave_ok",
      label: "Groups conference leave after restart-after-last-leave (R5aa)",
      state: input.groupsConferenceLeaveAfterRestartAfterLastLeaveOk ? "met" : "owed",
      detail: input.groupsConferenceLeaveAfterRestartAfterLastLeaveOk
        ? "Leave after restart-after-last-leave lab ready · SFU video Pass not claimed"
        : "Groups conference leave after restart-after-last-leave soak owed",
    },
    {
      id: "groups_conference_join_after_leave_after_restart_after_last_leave_ok",
      label: "Groups conference join after leave-after-restart-after-last-leave (R5ab)",
      state: input.groupsConferenceJoinAfterLeaveAfterRestartAfterLastLeaveOk ? "met" : "owed",
      detail: input.groupsConferenceJoinAfterLeaveAfterRestartAfterLastLeaveOk
        ? "Join after leave-after-restart-after-last-leave lab ready · SFU video Pass not claimed"
        : "Groups conference join after leave-after-restart-after-last-leave soak owed",
    },
    {
      id: "groups_conference_leave_rejoin_after_restart_after_last_leave_ok",
      label: "Groups conference leave→rejoin after restart-after-last-leave (R5ac)",
      state: input.groupsConferenceLeaveRejoinAfterRestartAfterLastLeaveOk ? "met" : "owed",
      detail: input.groupsConferenceLeaveRejoinAfterRestartAfterLastLeaveOk
        ? "Leave→rejoin after restart-after-last-leave lab ready · SFU video Pass not claimed"
        : "Groups conference leave→rejoin after restart-after-last-leave soak owed",
    },
    {
      id: "groups_conference_full_refuse_after_restart_after_last_leave_ok",
      label: "Groups conference full-refuse after restart-after-last-leave (R5ad)",
      state: input.groupsConferenceFullRefuseAfterRestartAfterLastLeaveOk ? "met" : "owed",
      detail: input.groupsConferenceFullRefuseAfterRestartAfterLastLeaveOk
        ? "Full-refuse after restart-after-last-leave lab ready · SFU video Pass not claimed"
        : "Groups conference full-refuse after restart-after-last-leave soak owed",
    },
    {
      id: "groups_conference_ended_refuse_after_restart_after_last_leave_ok",
      label: "Groups conference ended-refuse after restart-after-last-leave (R5ae)",
      state: input.groupsConferenceEndedRefuseAfterRestartAfterLastLeaveOk ? "met" : "owed",
      detail: input.groupsConferenceEndedRefuseAfterRestartAfterLastLeaveOk
        ? "Ended-refuse after restart-after-last-leave lab ready · SFU video Pass not claimed"
        : "Groups conference ended-refuse after restart-after-last-leave soak owed",
    },
    {
      id: "groups_conference_last_leave_end_after_restart_after_last_leave_ok",
      label: "Groups conference last-leave-end after restart-after-last-leave (R5af)",
      state: input.groupsConferenceLastLeaveEndAfterRestartAfterLastLeaveOk ? "met" : "owed",
      detail: input.groupsConferenceLastLeaveEndAfterRestartAfterLastLeaveOk
        ? "Last-leave-end after restart-after-last-leave lab ready · SFU video Pass not claimed"
        : "Groups conference last-leave-end after restart-after-last-leave soak owed",
    },
    {
      id: "groups_conference_restart_after_last_leave_end_after_restart_after_last_leave_ok",
      label: "Groups conference restart after last-leave-end after restart-after-last-leave (R5ag)",
      state: input.groupsConferenceRestartAfterLastLeaveEndAfterRestartAfterLastLeaveOk ? "met" : "owed",
      detail: input.groupsConferenceRestartAfterLastLeaveEndAfterRestartAfterLastLeaveOk
        ? "Restart after last-leave-end after restart-after-last-leave lab ready · SFU video Pass not claimed"
        : "Groups conference restart after last-leave-end after restart-after-last-leave soak owed",
    },
    {
      id: "groups_conference_leave_after_restart_after_last_leave_end_after_restart_after_last_leave_ok",
      label: "Groups conference leave after restart-after-last-leave-end-after-restart-after-last-leave (R5ah)",
      state: input.groupsConferenceLeaveAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveOk ? "met" : "owed",
      detail: input.groupsConferenceLeaveAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveOk
        ? "Leave after restart-after-last-leave-end-after-restart-after-last-leave lab ready · SFU video Pass not claimed"
        : "Groups conference leave after restart-after-last-leave-end-after-restart-after-last-leave soak owed",
    },
    {
      id: "groups_conference_join_after_leave_after_restart_after_last_leave_end_after_restart_after_last_leave_ok",
      label: "Groups conference join after leave-after-restart-after-last-leave-end-after-restart-after-last-leave (R5ai)",
      state: input.groupsConferenceJoinAfterLeaveAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveOk ? "met" : "owed",
      detail: input.groupsConferenceJoinAfterLeaveAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveOk
        ? "Join after leave after restart-after-last-leave-end-after-restart-after-last-leave lab ready · SFU video Pass not claimed"
        : "Groups conference join after leave-after-restart-after-last-leave-end-after-restart-after-last-leave soak owed",
    },
    {
      id: "groups_conference_leave_rejoin_after_restart_after_last_leave_end_after_restart_after_last_leave_ok",
      label: "Groups conference leave→rejoin after restart-after-last-leave-end-after-restart-after-last-leave (R5aj)",
      state: input.groupsConferenceLeaveRejoinAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveOk ? "met" : "owed",
      detail: input.groupsConferenceLeaveRejoinAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveOk
        ? "Leave→rejoin after restart-after-last-leave-end-after-restart-after-last-leave lab ready · SFU video Pass not claimed"
        : "Groups conference leave→rejoin after restart-after-last-leave-end-after-restart-after-last-leave soak owed",
    },
    {
      id: "groups_conference_full_refuse_after_restart_after_last_leave_end_after_restart_after_last_leave_ok",
      label: "Groups conference full-refuse after restart-after-last-leave-end-after-restart-after-last-leave (R5ak)",
      state: input.groupsConferenceFullRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveOk ? "met" : "owed",
      detail: input.groupsConferenceFullRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveOk
        ? "Leave→rejoin after restart-after-last-leave-end-after-restart-after-last-leave lab ready · SFU video Pass not claimed"
        : "Groups conference full-refuse after restart-after-last-leave-end-after-restart-after-last-leave soak owed",
    },
    {
      id: "groups_conference_ended_refuse_after_restart_after_last_leave_end_after_restart_after_last_leave_ok",
      label: "Groups conference ended-refuse after restart-after-last-leave-end-after-restart-after-last-leave (R5al)",
      state: input.groupsConferenceEndedRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveOk ? "met" : "owed",
      detail: input.groupsConferenceEndedRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveOk
        ? "Ended-refuse after restart-after-last-leave-end-after-restart-after-last-leave lab ready · SFU video Pass not claimed"
        : "Groups conference ended-refuse after restart-after-last-leave-end-after-restart-after-last-leave soak owed",
    },
    {
      id: "groups_conference_last_leave_end_after_restart_after_last_leave_end_after_restart_after_last_leave_ok",
      label: "Groups conference last-leave-end after restart-after-last-leave-end-after-restart-after-last-leave (R5am)",
      state: input.groupsConferenceLastLeaveEndAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveOk ? "met" : "owed",
      detail: input.groupsConferenceLastLeaveEndAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveOk
        ? "Last-leave-end after restart-after-last-leave-end-after-restart-after-last-leave lab ready · SFU video Pass not claimed"
        : "Groups conference last-leave-end after restart-after-last-leave-end-after-restart-after-last-leave soak owed",
    },
    {
      id: "quarantine_export_consent_ok",
      label: "Quarantine export-consent (G4f)",
      state: input.quarantineExportConsentOk ? "met" : "owed",
      detail: input.quarantineExportConsentOk
        ? "Export consent lab ready · AV invent not claimed"
        : "Quarantine export-consent soak owed",
    },
    {
      id: "quarantine_send_pointer_ok",
      label: "Quarantine send-pointer (G4g)",
      state: input.quarantineSendPointerOk ? "met" : "owed",
      detail: input.quarantineSendPointerOk
        ? "Send pointer lab ready · wire self-send Pass not claimed"
        : "Quarantine send-pointer soak owed",
    },
    {
      id: "quarantine_receive_pointer_ok",
      label: "Quarantine receive-pointer (G4h)",
      state: input.quarantineReceivePointerOk ? "met" : "owed",
      detail: input.quarantineReceivePointerOk
        ? "Receive pointer lab ready · wire receive Pass not claimed"
        : "Quarantine receive-pointer soak owed",
    },
    {
      id: "quarantine_receive_fetch_handoff_ok",
      label: "Quarantine receive→fetch handoff (G4i)",
      state: input.quarantineReceiveFetchHandoffOk ? "met" : "owed",
      detail: input.quarantineReceiveFetchHandoffOk
        ? "Receive→fetch handoff lab ready · didNotFetch · productionDhtPass false"
        : "Quarantine receive→fetch handoff soak owed",
    },
    {
      id: "quarantine_receive_fetch_lab_ok",
      label: "Quarantine receive→fetch lab (G4j)",
      state: input.quarantineReceiveFetchLabOk ? "met" : "owed",
      detail: input.quarantineReceiveFetchLabOk
        ? "Receive→fetch lab ready · labDidFetch · productionDhtPass false"
        : "Quarantine receive→fetch lab soak owed",
    },
    {
      id: "quarantine_receive_fetch_export_lab_ok",
      label: "Quarantine receive→fetch→export lab (G4k)",
      state: input.quarantineReceiveFetchExportLabOk ? "met" : "owed",
      detail: input.quarantineReceiveFetchExportLabOk
        ? "Receive→fetch→export lab ready · labDidFetch · exportedWithConsent · productionDhtPass false"
        : "Quarantine receive→fetch→export lab soak owed",
    },
    {
      id: "quarantine_receive_fetch_preview_lab_ok",
      label: "Quarantine receive→fetch→preview lab (G4l)",
      state: input.quarantineReceiveFetchPreviewLabOk ? "met" : "owed",
      detail: input.quarantineReceiveFetchPreviewLabOk
        ? "Receive→fetch→preview lab ready · labDidFetch · previewOk · productionDhtPass false"
        : "Quarantine receive→fetch→preview lab soak owed",
    },
    {
      id: "quarantine_receive_fetch_discard_lab_ok",
      label: "Quarantine receive→fetch→discard lab (G4m)",
      state: input.quarantineReceiveFetchDiscardLabOk ? "met" : "owed",
      detail: input.quarantineReceiveFetchDiscardLabOk
        ? "Receive→fetch→discard lab ready · labDidFetch · discarded · productionDhtPass false"
        : "Quarantine receive→fetch→discard lab soak owed",
    },
    {
      id: "quarantine_receive_fetch_discard_refuse_preview_lab_ok",
      label: "Quarantine receive→fetch→discard→refuse-preview lab (G4n)",
      state: input.quarantineReceiveFetchDiscardRefusePreviewLabOk ? "met" : "owed",
      detail: input.quarantineReceiveFetchDiscardRefusePreviewLabOk
        ? "Receive→fetch→discard→refuse-preview lab ready · labDidFetch · discarded · previewRefused · productionDhtPass false"
        : "Quarantine receive→fetch→discard→refuse-preview lab soak owed",
    },
    {
      id: "quarantine_receive_fetch_discard_refuse_export_lab_ok",
      label: "Quarantine receive→fetch→discard→refuse-export lab (G4o)",
      state: input.quarantineReceiveFetchDiscardRefuseExportLabOk ? "met" : "owed",
      detail: input.quarantineReceiveFetchDiscardRefuseExportLabOk
        ? "Receive→fetch→discard→refuse-export lab ready · labDidFetch · discarded · exportRefused · productionDhtPass false"
        : "Quarantine receive→fetch→discard→refuse-export lab soak owed",
    },
    {
      id: "quarantine_receive_fetch_discard_refuse_fetch_lab_ok",
      label: "Quarantine receive→fetch→discard→refuse-fetch lab (G4p)",
      state: input.quarantineReceiveFetchDiscardRefuseFetchLabOk ? "met" : "owed",
      detail: input.quarantineReceiveFetchDiscardRefuseFetchLabOk
        ? "Receive→fetch→discard→refuse-fetch lab ready · labDidFetch · discarded · fetchRefused · productionDhtPass false"
        : "Quarantine receive→fetch→discard→refuse-fetch lab soak owed",
    },
    {
      id: "quarantine_receive_fetch_discard_refuse_discard_lab_ok",
      label: "Quarantine receive→fetch→discard→refuse-discard lab (G4q)",
      state: input.quarantineReceiveFetchDiscardRefuseDiscardLabOk ? "met" : "owed",
      detail: input.quarantineReceiveFetchDiscardRefuseDiscardLabOk
        ? "Receive→fetch→discard→refuse-discard lab ready · labDidFetch · discarded · discardRefused · productionDhtPass false"
        : "Quarantine receive→fetch→discard→refuse-discard lab soak owed",
    },
    {
      id: "quarantine_receive_fetch_discard_refuse_list_lab_ok",
      label: "Quarantine receive→fetch→discard→refuse-list lab (G4r)",
      state: input.quarantineReceiveFetchDiscardRefuseListLabOk ? "met" : "owed",
      detail: input.quarantineReceiveFetchDiscardRefuseListLabOk
        ? "Receive→fetch→discard→refuse-list lab ready · labDidFetch · discarded · listRefused · productionDhtPass false"
        : "Quarantine receive→fetch→discard→refuse-list lab soak owed",
    },
    {
      id: "quarantine_receive_fetch_discard_refuse_preview_export_lab_ok",
      label: "Quarantine receive→fetch→discard→refuse-preview+export lab (G4s)",
      state: input.quarantineReceiveFetchDiscardRefusePreviewExportLabOk ? "met" : "owed",
      detail: input.quarantineReceiveFetchDiscardRefusePreviewExportLabOk
        ? "Receive→fetch→discard→refuse-preview+export lab ready · labDidFetch · discarded · previewRefused · exportRefused · productionDhtPass false"
        : "Quarantine receive→fetch→discard→refuse-preview+export lab soak owed",
    },
    {
      id: "quarantine_receive_fetch_discard_refuse_preview_export_list_lab_ok",
      label: "Quarantine receive→fetch→discard→refuse-preview+export+list lab (G4t)",
      state: input.quarantineReceiveFetchDiscardRefusePreviewExportListLabOk ? "met" : "owed",
      detail: input.quarantineReceiveFetchDiscardRefusePreviewExportListLabOk
        ? "Receive→fetch→discard→refuse-preview+export+list lab ready · labDidFetch · discarded · previewRefused · exportRefused · listRefused · productionDhtPass false"
        : "Quarantine receive→fetch→discard→refuse-preview+export+list lab soak owed",
    },
    {
      id: "quarantine_receive_fetch_discard_refuse_preview_export_list_fetch_lab_ok",
      label: "Quarantine receive→fetch→discard→refuse-preview+export+list+fetch lab (G4u)",
      state: input.quarantineReceiveFetchDiscardRefusePreviewExportListFetchLabOk ? "met" : "owed",
      detail: input.quarantineReceiveFetchDiscardRefusePreviewExportListFetchLabOk
        ? "Receive→fetch→discard→refuse-preview+export+list+fetch lab ready · labDidFetch · discarded · previewRefused · exportRefused · listRefused · fetchRefused · productionDhtPass false"
        : "Quarantine receive→fetch→discard→refuse-preview+export+list+fetch lab soak owed",
    },
    {
      id: "quarantine_receive_fetch_discard_refuse_preview_export_list_fetch_discard_lab_ok",
      label: "Quarantine receive→fetch→discard→refuse-preview+export+list+fetch+discard lab (G4v)",
      state: input.quarantineReceiveFetchDiscardRefusePreviewExportListFetchDiscardLabOk ? "met" : "owed",
      detail: input.quarantineReceiveFetchDiscardRefusePreviewExportListFetchDiscardLabOk
        ? "Receive→fetch→discard→refuse-preview+export+list+fetch+discard lab ready · labDidFetch · discarded · previewRefused · exportRefused · listRefused · fetchRefused · discardRefused · productionDhtPass false"
        : "Quarantine receive→fetch→discard→refuse-preview+export+list+fetch+discard lab soak owed",
    },
    {
      id: "quarantine_receive_fetch_discard_refuse_all_then_re_receive_lab_ok",
      label: "Quarantine receive→fetch→discard→refuse-all then re-receive lab (G4w)",
      state: input.quarantineReceiveFetchDiscardRefuseAllThenReReceiveLabOk ? "met" : "owed",
      detail: input.quarantineReceiveFetchDiscardRefuseAllThenReReceiveLabOk
        ? "Refuse-all then re-receive lab ready · refusedAll · cycled · labDidFetch · productionDhtPass false"
        : "Quarantine receive→fetch→discard→refuse-all then re-receive lab soak owed",
    },
    {
      id: "quarantine_receive_fetch_discard_refuse_all_then_re_receive_then_discard_lab_ok",
      label: "Quarantine receive→fetch→discard→refuse-all then re-receive then discard lab (G4x)",
      state: input.quarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardLabOk ? "met" : "owed",
      detail: input.quarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardLabOk
        ? "Refuse-all then re-receive then discard lab ready · refusedAll · cycled · labDidFetch · discarded · productionDhtPass false"
        : "Quarantine receive→fetch→discard→refuse-all then re-receive then discard lab soak owed",
    },
    {
      id: "quarantine_receive_fetch_discard_refuse_all_then_re_receive_then_discard_refuse_preview_lab_ok",
      label: "Quarantine receive→fetch→discard→refuse-all then re-receive then discard→refuse-preview lab (G4y)",
      state: input.quarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewLabOk ? "met" : "owed",
      detail: input.quarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewLabOk
        ? "Refuse-all then re-receive then discard→refuse-preview lab ready · refusedAll · cycled · labDidFetch · discarded · previewRefused · productionDhtPass false"
        : "Quarantine receive→fetch→discard→refuse-all then re-receive then discard→refuse-preview lab soak owed",
    },
    {
      id: "quarantine_receive_fetch_discard_refuse_all_then_re_receive_then_discard_refuse_preview_export_lab_ok",
      label: "Quarantine receive→fetch→discard→refuse-all then re-receive then discard→refuse-preview+export lab (G4z)",
      state: input.quarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportLabOk ? "met" : "owed",
      detail: input.quarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportLabOk
        ? "Refuse-all then re-receive then discard→refuse-preview+export lab ready · refusedAll · cycled · labDidFetch · discarded · previewRefused · exportRefused · productionDhtPass false"
        : "Quarantine receive→fetch→discard→refuse-all then re-receive then discard→refuse-preview+export lab soak owed",
    },
    {
      id: "quarantine_receive_fetch_discard_refuse_all_then_re_receive_then_discard_refuse_preview_export_list_lab_ok",
      label: "Quarantine receive→fetch→discard→refuse-all then re-receive then discard→refuse-preview+export+list lab (G4aa)",
      state: input.quarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListLabOk ? "met" : "owed",
      detail: input.quarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListLabOk
        ? "Refuse-all then re-receive then discard→refuse-preview+export+list lab ready · refusedAll · cycled · labDidFetch · discarded · previewRefused · exportRefused · listRefused · productionDhtPass false"
        : "Quarantine receive→fetch→discard→refuse-all then re-receive then discard→refuse-preview+export+list lab soak owed",
    },
    {
      id: "quarantine_receive_fetch_discard_refuse_all_then_re_receive_then_discard_refuse_preview_export_list_fetch_lab_ok",
      label: "Quarantine receive→fetch→discard→refuse-all then re-receive then discard→refuse-preview+export+list+fetch lab (G4ab)",
      state: input.quarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListFetchLabOk ? "met" : "owed",
      detail: input.quarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListFetchLabOk
        ? "Refuse-all then re-receive then discard→refuse-preview+export+list+fetch lab ready · refusedAll · cycled · labDidFetch · discarded · previewRefused · exportRefused · listRefused · fetchRefused · productionDhtPass false"
        : "Quarantine receive→fetch→discard→refuse-all then re-receive then discard→refuse-preview+export+list+fetch lab soak owed",
    },
    {
      id: "pass_flags_false",
      label: "Hard Pass flags stay false",
      state: passFlagsFalse ? "met" : "owed",
      detail: passFlagsFalse
        ? "productionDhtPass / sfuVideoClaimable / multipartySyncClaimable false"
        : "A Pass flag was invent-true — refuse cold-run lab",
    },
    {
      id: "tor_dht_unsupported_honesty",
      label: "Tor/DHT unsupported honesty",
      state: input.torDhtUnsupportedHonesty ? "met" : "owed",
      detail: input.torDhtUnsupportedHonesty
        ? "Unsupported this release · ≠ Verified invent"
        : "Honesty owed",
    },
    {
      id: "operator_release_exe_smoke",
      label: "Operator release-exe smoke (#2086)",
      state: input.operatorReleaseExePass ? "met" : "owed",
      detail: input.operatorReleaseExePass
        ? "Release-exe create→shell · doors usable · Tor/DHT still unsupported"
        : "Release-exe Operator §1–2 owed · lab soak ≠ Pass",
    },
  ];

  const metCount = criteria.filter((row) => row.state === "met").length;
  const owedCount = criteria.filter((row) => row.state === "owed").length;
  /** Release-exe smoke gates Pass only — lab soak may leave it owed. */
  const ladderOwedCount = criteria.filter(
    (row) => row.id !== "operator_release_exe_smoke" && row.state === "owed",
  ).length;
  const labReady = ladderOwedCount === 0;
  const operatorColdRunPass = labReady && input.operatorReleaseExePass;
  const packagedDemoClaimable = operatorColdRunPass;

  return {
    version: 1,
    packagedDemoClaimable,
    operatorColdRunPass,
    labReady,
    metCount,
    owedCount,
    criteria,
    honesty: operatorColdRunPass
      ? "Operator cold-run Pass claimable · release-exe Operator §1–2 Landed (#2086/#2087) · Tor Verified / productionDhtPass / SFU video / multiparty sync still false"
      : labReady
        ? "Operator cold-run lab ready · packaged demo Pass not claimed · release-exe operator still owed · Tor/DHT unsupported this release"
        : `Operator cold-run lab incomplete (${owedCount} owed) · packaged demo Pass not claimed`,
  };
};

export type OperatorColdRunLabSoakResult = Readonly<{
  ok: boolean;
  classification: "Landed" | "Blocked";
  /** Lab soak never claims marketing Pass. */
  packagedDemoClaimable: false;
  operatorColdRunPass: false;
  evaluation: OperatorColdRunEvaluation;
  detail: string;
}>;

/**
 * In-process cold-run composition (demo face · D1.27 · R6e · G4-core · R5o · G4d · G4e · G4f · G4g · G4h · G4i · G4j · G4k · G4l · G4m · G4n · G4o · G4p · G4q · G4r · G4s · G4t · G4u · G4v · G4w · G4x · G4y · G4z · G4aa · G4ab · R5p · R5q · R5r · R5s · R5t · R5u · R5v · R5w · R5x · R5y · R5z · R5aa · R5ab · R5ac · R5ad · R5ae · R5af · R5ag · R5ah · R5ai · R5aj · R5ak · R5al · R5am).
 * Does not invent packaged demo Pass or Tor Verified.
 */
export const runOperatorColdRunLabSoak = async (): Promise<OperatorColdRunLabSoakResult> => {
  const demoFace = evaluateRemasterDemoFace();
  const readiness = evaluatePackagedDemoReadiness(
    remasterPackagedDemoReadinessInput({
      demoFaceDefaultOn: demoFace.demoFace,
      /** Lab soak ≠ release-exe Pass. */
      operatorReleaseExePass: false,
    }),
  );

  const torPorts = createLabTorPorts({ profileId: `cold-run-${Date.now()}` });
  const bridges = torPorts.setBridges({
    useBridges: true,
    lines: normalizeBridgeLines("obfs4 127.0.0.1:443 fingerprint cert=x iat-mode=0"),
  });
  const bridgesConfigOk = bridges.useBridges === true
    && bridges.lines.length === 1
    && bridges.lines[0]!.startsWith("Bridge obfs4 ");

  const fileTransfer = await runRemasterFileTransferWireSoak();
  const fileTransferLabOk = fileTransfer.ok
    && fileTransfer.productionDhtPass === false
    && fileTransfer.dhtUnsupportedThisRelease === true;

  const groupsSfu = runGroupsConferenceSfuAttachSoak();
  const groupsConferenceSfuOk = groupsSfu.ok
    && groupsSfu.sfuVideoClaimable === false
    && groupsSfu.videoSessionReady === true;

  const filesFetch = await runFilesFetchByHashLabSoak();
  const filesFetchByHashOk = filesFetch.ok
    && filesFetch.productionDhtPass === false
    && filesFetch.dhtUnsupportedThisRelease === true;

  const filesOffer = await runFilesOfferByHashLabSoak();
  const filesOfferByHashOk = filesOffer.ok
    && filesOffer.productionDhtPass === false
    && filesOffer.dhtUnsupportedThisRelease === true;

  const multipartyVis = await runGroupsMultipartyPeerVisibilitySoak();
  const groupsMultipartyPeerVisibilityOk = multipartyVis.ok
    && multipartyVis.multipartySyncClaimable === false;

  const roster = runGroupsConferenceRosterSoak();
  const groupsConferenceRosterOk = roster.ok
    && roster.sfuVideoClaimable === false
    && roster.multipartySyncClaimable === false;

  const exportConsent = await runQuarantineExportConsentLabSoak();
  const quarantineExportConsentOk = exportConsent.ok
    && exportConsent.productionDhtPass === false
    && exportConsent.allowSystemOpen === false;

  const conferenceEnd = runGroupsConferenceEndSoak();
  const groupsConferenceEndOk = conferenceEnd.ok
    && conferenceEnd.sfuVideoClaimable === false
    && conferenceEnd.multipartySyncClaimable === false;

  const sendPointer = await runQuarantineSendPointerLabSoak();
  const quarantineSendPointerOk = sendPointer.ok
    && sendPointer.productionDhtPass === false
    && sendPointer.liveWireSelfSendClaimable === false
    && sendPointer.allowSystemOpen === false;

  const conferenceRestart = runGroupsConferenceRestartSoak();
  const groupsConferenceRestartOk = conferenceRestart.ok
    && conferenceRestart.sfuVideoClaimable === false
    && conferenceRestart.multipartySyncClaimable === false;

  const receivePointer = await runQuarantineReceivePointerLabSoak();
  const quarantineReceivePointerOk = receivePointer.ok
    && receivePointer.productionDhtPass === false
    && receivePointer.liveWireReceiveClaimable === false
    && receivePointer.allowSystemOpen === false;

  const leaveMember = runGroupsConferenceLeaveMemberSoak();
  const groupsConferenceLeaveMemberOk = leaveMember.ok
    && leaveMember.sfuVideoClaimable === false
    && leaveMember.multipartySyncClaimable === false;

  const receiveFetchHandoff = await runQuarantineReceiveFetchHandoffLabSoak();
  const quarantineReceiveFetchHandoffOk = receiveFetchHandoff.ok
    && receiveFetchHandoff.productionDhtPass === false
    && receiveFetchHandoff.liveWireReceiveClaimable === false
    && receiveFetchHandoff.didNotFetch === true
    && receiveFetchHandoff.allowSystemOpen === false;

  const joinMember = runGroupsConferenceJoinMemberSoak();
  const groupsConferenceJoinMemberOk = joinMember.ok
    && joinMember.sfuVideoClaimable === false
    && joinMember.multipartySyncClaimable === false;

  const receiveFetchLab = await runQuarantineReceiveFetchLabSoak();
  const quarantineReceiveFetchLabOk = receiveFetchLab.ok
    && receiveFetchLab.productionDhtPass === false
    && receiveFetchLab.liveWireReceiveClaimable === false
    && receiveFetchLab.labDidFetch === true
    && receiveFetchLab.dhtUnsupportedThisRelease === true
    && receiveFetchLab.allowSystemOpen === false;

  const leaveRejoin = runGroupsConferenceLeaveRejoinSoak();
  const groupsConferenceLeaveRejoinOk = leaveRejoin.ok
    && leaveRejoin.sfuVideoClaimable === false
    && leaveRejoin.multipartySyncClaimable === false;

  const receiveFetchExportLab = await runQuarantineReceiveFetchExportLabSoak();
  const quarantineReceiveFetchExportLabOk = receiveFetchExportLab.ok
    && receiveFetchExportLab.productionDhtPass === false
    && receiveFetchExportLab.liveWireReceiveClaimable === false
    && receiveFetchExportLab.labDidFetch === true
    && receiveFetchExportLab.exportedWithConsent === true
    && receiveFetchExportLab.dhtUnsupportedThisRelease === true
    && receiveFetchExportLab.allowSystemOpen === false;

  const fullRefuse = runGroupsConferenceFullRefuseSoak();
  const groupsConferenceFullRefuseOk = fullRefuse.ok
    && fullRefuse.refused === true
    && fullRefuse.sfuVideoClaimable === false
    && fullRefuse.multipartySyncClaimable === false;

  const receiveFetchPreviewLab = await runQuarantineReceiveFetchPreviewLabSoak();
  const quarantineReceiveFetchPreviewLabOk = receiveFetchPreviewLab.ok
    && receiveFetchPreviewLab.productionDhtPass === false
    && receiveFetchPreviewLab.liveWireReceiveClaimable === false
    && receiveFetchPreviewLab.labDidFetch === true
    && receiveFetchPreviewLab.previewOk === true
    && receiveFetchPreviewLab.dhtUnsupportedThisRelease === true
    && receiveFetchPreviewLab.allowSystemOpen === false;

  const endedRefuse = runGroupsConferenceEndedRefuseSoak();
  const groupsConferenceEndedRefuseOk = endedRefuse.ok
    && endedRefuse.refused === true
    && endedRefuse.sfuVideoClaimable === false
    && endedRefuse.multipartySyncClaimable === false;

  const receiveFetchDiscardLab = await runQuarantineReceiveFetchDiscardLabSoak();
  const quarantineReceiveFetchDiscardLabOk = receiveFetchDiscardLab.ok
    && receiveFetchDiscardLab.productionDhtPass === false
    && receiveFetchDiscardLab.liveWireReceiveClaimable === false
    && receiveFetchDiscardLab.labDidFetch === true
    && receiveFetchDiscardLab.discarded === true
    && receiveFetchDiscardLab.dhtUnsupportedThisRelease === true
    && receiveFetchDiscardLab.allowSystemOpen === false;

  const lastLeaveEnd = runGroupsConferenceLastLeaveEndSoak();
  const groupsConferenceLastLeaveEndOk = lastLeaveEnd.ok
    && lastLeaveEnd.ended === true
    && lastLeaveEnd.sfuVideoClaimable === false
    && lastLeaveEnd.multipartySyncClaimable === false;

  const receiveFetchDiscardRefusePreviewLab = await runQuarantineReceiveFetchDiscardRefusePreviewLabSoak();
  const quarantineReceiveFetchDiscardRefusePreviewLabOk = receiveFetchDiscardRefusePreviewLab.ok
    && receiveFetchDiscardRefusePreviewLab.productionDhtPass === false
    && receiveFetchDiscardRefusePreviewLab.liveWireReceiveClaimable === false
    && receiveFetchDiscardRefusePreviewLab.labDidFetch === true
    && receiveFetchDiscardRefusePreviewLab.discarded === true
    && receiveFetchDiscardRefusePreviewLab.previewRefused === true
    && receiveFetchDiscardRefusePreviewLab.dhtUnsupportedThisRelease === true
    && receiveFetchDiscardRefusePreviewLab.allowSystemOpen === false;


  const restartAfterLastLeave = runGroupsConferenceRestartAfterLastLeaveSoak();
  const groupsConferenceRestartAfterLastLeaveOk = restartAfterLastLeave.ok
    && restartAfterLastLeave.restarted === true
    && restartAfterLastLeave.sfuVideoClaimable === false
    && restartAfterLastLeave.multipartySyncClaimable === false;

  const receiveFetchDiscardRefuseExportLab = await runQuarantineReceiveFetchDiscardRefuseExportLabSoak();
  const quarantineReceiveFetchDiscardRefuseExportLabOk = receiveFetchDiscardRefuseExportLab.ok
    && receiveFetchDiscardRefuseExportLab.productionDhtPass === false
    && receiveFetchDiscardRefuseExportLab.liveWireReceiveClaimable === false
    && receiveFetchDiscardRefuseExportLab.labDidFetch === true
    && receiveFetchDiscardRefuseExportLab.discarded === true
    && receiveFetchDiscardRefuseExportLab.exportRefused === true
    && receiveFetchDiscardRefuseExportLab.dhtUnsupportedThisRelease === true
    && receiveFetchDiscardRefuseExportLab.allowSystemOpen === false;


  const leaveAfterRestartAfterLastLeave = runGroupsConferenceLeaveAfterRestartAfterLastLeaveSoak();
  const groupsConferenceLeaveAfterRestartAfterLastLeaveOk = leaveAfterRestartAfterLastLeave.ok
    && leaveAfterRestartAfterLastLeave.left === true
    && leaveAfterRestartAfterLastLeave.sfuVideoClaimable === false
    && leaveAfterRestartAfterLastLeave.multipartySyncClaimable === false;

  const receiveFetchDiscardRefuseFetchLab = await runQuarantineReceiveFetchDiscardRefuseFetchLabSoak();
  const quarantineReceiveFetchDiscardRefuseFetchLabOk = receiveFetchDiscardRefuseFetchLab.ok
    && receiveFetchDiscardRefuseFetchLab.productionDhtPass === false
    && receiveFetchDiscardRefuseFetchLab.liveWireReceiveClaimable === false
    && receiveFetchDiscardRefuseFetchLab.labDidFetch === true
    && receiveFetchDiscardRefuseFetchLab.discarded === true
    && receiveFetchDiscardRefuseFetchLab.fetchRefused === true
    && receiveFetchDiscardRefuseFetchLab.dhtUnsupportedThisRelease === true
    && receiveFetchDiscardRefuseFetchLab.allowSystemOpen === false;


  const joinAfterLeaveAfterRestartAfterLastLeave = runGroupsConferenceJoinAfterLeaveAfterRestartAfterLastLeaveSoak();
  const groupsConferenceJoinAfterLeaveAfterRestartAfterLastLeaveOk = joinAfterLeaveAfterRestartAfterLastLeave.ok
    && joinAfterLeaveAfterRestartAfterLastLeave.joined === true
    && joinAfterLeaveAfterRestartAfterLastLeave.sfuVideoClaimable === false
    && joinAfterLeaveAfterRestartAfterLastLeave.multipartySyncClaimable === false;

  const receiveFetchDiscardRefuseDiscardLab = await runQuarantineReceiveFetchDiscardRefuseDiscardLabSoak();
  const quarantineReceiveFetchDiscardRefuseDiscardLabOk = receiveFetchDiscardRefuseDiscardLab.ok
    && receiveFetchDiscardRefuseDiscardLab.productionDhtPass === false
    && receiveFetchDiscardRefuseDiscardLab.liveWireReceiveClaimable === false
    && receiveFetchDiscardRefuseDiscardLab.labDidFetch === true
    && receiveFetchDiscardRefuseDiscardLab.discarded === true
    && receiveFetchDiscardRefuseDiscardLab.discardRefused === true
    && receiveFetchDiscardRefuseDiscardLab.dhtUnsupportedThisRelease === true
    && receiveFetchDiscardRefuseDiscardLab.allowSystemOpen === false;


  const leaveRejoinAfterRestartAfterLastLeave = runGroupsConferenceLeaveRejoinAfterRestartAfterLastLeaveSoak();
  const groupsConferenceLeaveRejoinAfterRestartAfterLastLeaveOk = leaveRejoinAfterRestartAfterLastLeave.ok
    && leaveRejoinAfterRestartAfterLastLeave.cycled === true
    && leaveRejoinAfterRestartAfterLastLeave.sfuVideoClaimable === false
    && leaveRejoinAfterRestartAfterLastLeave.multipartySyncClaimable === false;

  const receiveFetchDiscardRefuseListLab = await runQuarantineReceiveFetchDiscardRefuseListLabSoak();
  const quarantineReceiveFetchDiscardRefuseListLabOk = receiveFetchDiscardRefuseListLab.ok
    && receiveFetchDiscardRefuseListLab.productionDhtPass === false
    && receiveFetchDiscardRefuseListLab.liveWireReceiveClaimable === false
    && receiveFetchDiscardRefuseListLab.labDidFetch === true
    && receiveFetchDiscardRefuseListLab.discarded === true
    && receiveFetchDiscardRefuseListLab.listRefused === true
    && receiveFetchDiscardRefuseListLab.dhtUnsupportedThisRelease === true
    && receiveFetchDiscardRefuseListLab.allowSystemOpen === false;


  const fullRefuseAfterRestartAfterLastLeave = runGroupsConferenceFullRefuseAfterRestartAfterLastLeaveSoak();
  const groupsConferenceFullRefuseAfterRestartAfterLastLeaveOk = fullRefuseAfterRestartAfterLastLeave.ok
    && fullRefuseAfterRestartAfterLastLeave.refused === true
    && fullRefuseAfterRestartAfterLastLeave.sfuVideoClaimable === false
    && fullRefuseAfterRestartAfterLastLeave.multipartySyncClaimable === false;

  const receiveFetchDiscardRefusePreviewExportLab = await runQuarantineReceiveFetchDiscardRefusePreviewExportLabSoak();
  const quarantineReceiveFetchDiscardRefusePreviewExportLabOk = receiveFetchDiscardRefusePreviewExportLab.ok
    && receiveFetchDiscardRefusePreviewExportLab.productionDhtPass === false
    && receiveFetchDiscardRefusePreviewExportLab.liveWireReceiveClaimable === false
    && receiveFetchDiscardRefusePreviewExportLab.labDidFetch === true
    && receiveFetchDiscardRefusePreviewExportLab.discarded === true
    && receiveFetchDiscardRefusePreviewExportLab.previewRefused === true
    && receiveFetchDiscardRefusePreviewExportLab.exportRefused === true
    && receiveFetchDiscardRefusePreviewExportLab.dhtUnsupportedThisRelease === true
    && receiveFetchDiscardRefusePreviewExportLab.allowSystemOpen === false;


  const endedRefuseAfterRestartAfterLastLeave = runGroupsConferenceEndedRefuseAfterRestartAfterLastLeaveSoak();
  const groupsConferenceEndedRefuseAfterRestartAfterLastLeaveOk = endedRefuseAfterRestartAfterLastLeave.ok
    && endedRefuseAfterRestartAfterLastLeave.refused === true
    && endedRefuseAfterRestartAfterLastLeave.sfuVideoClaimable === false
    && endedRefuseAfterRestartAfterLastLeave.multipartySyncClaimable === false;

  const receiveFetchDiscardRefusePreviewExportListLab = await runQuarantineReceiveFetchDiscardRefusePreviewExportListLabSoak();
  const quarantineReceiveFetchDiscardRefusePreviewExportListLabOk = receiveFetchDiscardRefusePreviewExportListLab.ok
    && receiveFetchDiscardRefusePreviewExportListLab.productionDhtPass === false
    && receiveFetchDiscardRefusePreviewExportListLab.liveWireReceiveClaimable === false
    && receiveFetchDiscardRefusePreviewExportListLab.labDidFetch === true
    && receiveFetchDiscardRefusePreviewExportListLab.discarded === true
    && receiveFetchDiscardRefusePreviewExportListLab.previewRefused === true
    && receiveFetchDiscardRefusePreviewExportListLab.exportRefused === true
    && receiveFetchDiscardRefusePreviewExportListLab.listRefused === true
    && receiveFetchDiscardRefusePreviewExportListLab.dhtUnsupportedThisRelease === true
    && receiveFetchDiscardRefusePreviewExportListLab.allowSystemOpen === false;


  const lastLeaveEndAfterRestartAfterLastLeave = runGroupsConferenceLastLeaveEndAfterRestartAfterLastLeaveSoak();
  const groupsConferenceLastLeaveEndAfterRestartAfterLastLeaveOk = lastLeaveEndAfterRestartAfterLastLeave.ok
    && lastLeaveEndAfterRestartAfterLastLeave.ended === true
    && lastLeaveEndAfterRestartAfterLastLeave.sfuVideoClaimable === false
    && lastLeaveEndAfterRestartAfterLastLeave.multipartySyncClaimable === false;

  const receiveFetchDiscardRefusePreviewExportListFetchLab = await runQuarantineReceiveFetchDiscardRefusePreviewExportListFetchLabSoak();
  const quarantineReceiveFetchDiscardRefusePreviewExportListFetchLabOk = receiveFetchDiscardRefusePreviewExportListFetchLab.ok
    && receiveFetchDiscardRefusePreviewExportListFetchLab.productionDhtPass === false
    && receiveFetchDiscardRefusePreviewExportListFetchLab.liveWireReceiveClaimable === false
    && receiveFetchDiscardRefusePreviewExportListFetchLab.labDidFetch === true
    && receiveFetchDiscardRefusePreviewExportListFetchLab.discarded === true
    && receiveFetchDiscardRefusePreviewExportListFetchLab.previewRefused === true
    && receiveFetchDiscardRefusePreviewExportListFetchLab.exportRefused === true
    && receiveFetchDiscardRefusePreviewExportListFetchLab.listRefused === true
    && receiveFetchDiscardRefusePreviewExportListFetchLab.fetchRefused === true
    && receiveFetchDiscardRefusePreviewExportListFetchLab.dhtUnsupportedThisRelease === true
    && receiveFetchDiscardRefusePreviewExportListFetchLab.allowSystemOpen === false;


  const restartAfterLastLeaveEndAfterRestartAfterLastLeave = runGroupsConferenceRestartAfterLastLeaveEndAfterRestartAfterLastLeaveSoak();
  const groupsConferenceRestartAfterLastLeaveEndAfterRestartAfterLastLeaveOk = restartAfterLastLeaveEndAfterRestartAfterLastLeave.ok
    && restartAfterLastLeaveEndAfterRestartAfterLastLeave.restarted === true
    && restartAfterLastLeaveEndAfterRestartAfterLastLeave.sfuVideoClaimable === false
    && restartAfterLastLeaveEndAfterRestartAfterLastLeave.multipartySyncClaimable === false;

  const receiveFetchDiscardRefusePreviewExportListFetchDiscardLab = await runQuarantineReceiveFetchDiscardRefusePreviewExportListFetchDiscardLabSoak();
  const quarantineReceiveFetchDiscardRefusePreviewExportListFetchDiscardLabOk = receiveFetchDiscardRefusePreviewExportListFetchDiscardLab.ok
    && receiveFetchDiscardRefusePreviewExportListFetchDiscardLab.productionDhtPass === false
    && receiveFetchDiscardRefusePreviewExportListFetchDiscardLab.liveWireReceiveClaimable === false
    && receiveFetchDiscardRefusePreviewExportListFetchDiscardLab.labDidFetch === true
    && receiveFetchDiscardRefusePreviewExportListFetchDiscardLab.discarded === true
    && receiveFetchDiscardRefusePreviewExportListFetchDiscardLab.previewRefused === true
    && receiveFetchDiscardRefusePreviewExportListFetchDiscardLab.exportRefused === true
    && receiveFetchDiscardRefusePreviewExportListFetchDiscardLab.listRefused === true
    && receiveFetchDiscardRefusePreviewExportListFetchDiscardLab.fetchRefused === true
    && receiveFetchDiscardRefusePreviewExportListFetchDiscardLab.discardRefused === true
    && receiveFetchDiscardRefusePreviewExportListFetchDiscardLab.dhtUnsupportedThisRelease === true
    && receiveFetchDiscardRefusePreviewExportListFetchDiscardLab.allowSystemOpen === false;


  const leaveAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave = runGroupsConferenceLeaveAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveSoak();
  const groupsConferenceLeaveAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveOk = leaveAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave.ok
    && leaveAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave.left === true
    && leaveAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave.sfuVideoClaimable === false
    && leaveAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave.multipartySyncClaimable === false;

  const receiveFetchDiscardRefuseAllThenReReceiveLab = await runQuarantineReceiveFetchDiscardRefuseAllThenReReceiveLabSoak();
  const quarantineReceiveFetchDiscardRefuseAllThenReReceiveLabOk = receiveFetchDiscardRefuseAllThenReReceiveLab.ok
    && receiveFetchDiscardRefuseAllThenReReceiveLab.productionDhtPass === false
    && receiveFetchDiscardRefuseAllThenReReceiveLab.liveWireReceiveClaimable === false
    && receiveFetchDiscardRefuseAllThenReReceiveLab.refusedAll === true
    && receiveFetchDiscardRefuseAllThenReReceiveLab.cycled === true
    && receiveFetchDiscardRefuseAllThenReReceiveLab.labDidFetch === true
    && receiveFetchDiscardRefuseAllThenReReceiveLab.dhtUnsupportedThisRelease === true
    && receiveFetchDiscardRefuseAllThenReReceiveLab.allowSystemOpen === false;


  const joinAfterLeaveAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave = runGroupsConferenceJoinAfterLeaveAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveSoak();
  const groupsConferenceJoinAfterLeaveAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveOk = joinAfterLeaveAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave.ok
    && joinAfterLeaveAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave.joined === true
    && joinAfterLeaveAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave.sfuVideoClaimable === false
    && joinAfterLeaveAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave.multipartySyncClaimable === false;

  const receiveFetchDiscardRefuseAllThenReReceiveThenDiscardLab = await runQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardLabSoak();
  const quarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardLabOk = receiveFetchDiscardRefuseAllThenReReceiveThenDiscardLab.ok
    && receiveFetchDiscardRefuseAllThenReReceiveThenDiscardLab.productionDhtPass === false
    && receiveFetchDiscardRefuseAllThenReReceiveThenDiscardLab.liveWireReceiveClaimable === false
    && receiveFetchDiscardRefuseAllThenReReceiveThenDiscardLab.refusedAll === true
    && receiveFetchDiscardRefuseAllThenReReceiveThenDiscardLab.cycled === true
    && receiveFetchDiscardRefuseAllThenReReceiveThenDiscardLab.labDidFetch === true
    && receiveFetchDiscardRefuseAllThenReReceiveThenDiscardLab.discarded === true
    && receiveFetchDiscardRefuseAllThenReReceiveThenDiscardLab.dhtUnsupportedThisRelease === true
    && receiveFetchDiscardRefuseAllThenReReceiveThenDiscardLab.allowSystemOpen === false;


  const leaveRejoinAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave = runGroupsConferenceLeaveRejoinAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveSoak();
  const groupsConferenceLeaveRejoinAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveOk = leaveRejoinAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave.ok
    && leaveRejoinAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave.cycled === true
    && leaveRejoinAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave.sfuVideoClaimable === false
    && leaveRejoinAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave.multipartySyncClaimable === false;

  const receiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewLab = await runQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewLabSoak();
  const quarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewLabOk = receiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewLab.ok
    && receiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewLab.productionDhtPass === false
    && receiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewLab.liveWireReceiveClaimable === false
    && receiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewLab.refusedAll === true
    && receiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewLab.cycled === true
    && receiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewLab.labDidFetch === true
    && receiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewLab.discarded === true
    && receiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewLab.previewRefused === true
    && receiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewLab.dhtUnsupportedThisRelease === true
    && receiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewLab.allowSystemOpen === false;


  const fullRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave = runGroupsConferenceFullRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveSoak();
  const groupsConferenceFullRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveOk = fullRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave.ok
    && fullRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave.refused === true
    && fullRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave.sfuVideoClaimable === false
    && fullRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave.multipartySyncClaimable === false;

  const receiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportLab = await runQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportLabSoak();
  const quarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportLabOk = receiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportLab.ok
    && receiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportLab.productionDhtPass === false
    && receiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportLab.liveWireReceiveClaimable === false
    && receiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportLab.refusedAll === true
    && receiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportLab.cycled === true
    && receiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportLab.labDidFetch === true
    && receiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportLab.discarded === true
    && receiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportLab.previewRefused === true
    && receiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportLab.exportRefused === true
    && receiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportLab.dhtUnsupportedThisRelease === true
    && receiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportLab.allowSystemOpen === false;


  const endedRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave = runGroupsConferenceEndedRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveSoak();
  const groupsConferenceEndedRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveOk = endedRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave.ok
    && endedRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave.refused === true
    && endedRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave.sfuVideoClaimable === false
    && endedRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave.multipartySyncClaimable === false;

  const receiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListLab = await runQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListLabSoak();
  const quarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListLabOk = receiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListLab.ok
    && receiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListLab.productionDhtPass === false
    && receiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListLab.liveWireReceiveClaimable === false
    && receiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListLab.refusedAll === true
    && receiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListLab.cycled === true
    && receiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListLab.labDidFetch === true
    && receiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListLab.discarded === true
    && receiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListLab.previewRefused === true
    && receiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListLab.exportRefused === true
    && receiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListLab.listRefused === true
    && receiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListLab.dhtUnsupportedThisRelease === true
    && receiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListLab.allowSystemOpen === false;


  const lastLeaveEndAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave = runGroupsConferenceLastLeaveEndAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveSoak();
  const groupsConferenceLastLeaveEndAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveOk = lastLeaveEndAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave.ok
    && lastLeaveEndAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave.ended === true
    && lastLeaveEndAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave.sfuVideoClaimable === false
    && lastLeaveEndAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave.multipartySyncClaimable === false;

  const receiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListFetchLab = await runQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListFetchLabSoak();
  const quarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListFetchLabOk = receiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListFetchLab.ok
    && receiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListFetchLab.productionDhtPass === false
    && receiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListFetchLab.liveWireReceiveClaimable === false
    && receiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListFetchLab.refusedAll === true
    && receiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListFetchLab.cycled === true
    && receiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListFetchLab.labDidFetch === true
    && receiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListFetchLab.discarded === true
    && receiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListFetchLab.previewRefused === true
    && receiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListFetchLab.exportRefused === true
    && receiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListFetchLab.listRefused === true
    && receiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListFetchLab.fetchRefused === true
    && receiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListFetchLab.dhtUnsupportedThisRelease === true
    && receiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListFetchLab.allowSystemOpen === false;

  const evaluation = evaluateOperatorColdRun(
    remasterOperatorColdRunInput({
      demoFaceOn: demoFace.demoFace,
      coreOpsReady: readiness.coreOpsReady,
      bridgesConfigOk,
      fileTransferLabOk,
      groupsConferenceSfuOk,
      filesFetchByHashOk,
      filesOfferByHashOk,
      groupsMultipartyPeerVisibilityOk,
      groupsConferenceRosterOk,
      groupsConferenceEndOk,
      groupsConferenceRestartOk,
      groupsConferenceLeaveMemberOk,
      groupsConferenceJoinMemberOk,
      groupsConferenceLeaveRejoinOk,
      groupsConferenceFullRefuseOk,
      groupsConferenceEndedRefuseOk,
      groupsConferenceLastLeaveEndOk,
      groupsConferenceRestartAfterLastLeaveOk,
      groupsConferenceLeaveAfterRestartAfterLastLeaveOk,
      groupsConferenceJoinAfterLeaveAfterRestartAfterLastLeaveOk,
      groupsConferenceLeaveRejoinAfterRestartAfterLastLeaveOk,
      groupsConferenceFullRefuseAfterRestartAfterLastLeaveOk,
      groupsConferenceEndedRefuseAfterRestartAfterLastLeaveOk,
      groupsConferenceLastLeaveEndAfterRestartAfterLastLeaveOk,
      groupsConferenceRestartAfterLastLeaveEndAfterRestartAfterLastLeaveOk,
      groupsConferenceLeaveAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveOk,
      groupsConferenceJoinAfterLeaveAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveOk,
      groupsConferenceLeaveRejoinAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveOk,
      groupsConferenceFullRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveOk,
      groupsConferenceEndedRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveOk,
      groupsConferenceLastLeaveEndAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveOk,
      quarantineExportConsentOk,
      quarantineSendPointerOk,
      quarantineReceivePointerOk,
      quarantineReceiveFetchHandoffOk,
      quarantineReceiveFetchLabOk,
      quarantineReceiveFetchExportLabOk,
      quarantineReceiveFetchPreviewLabOk,
      quarantineReceiveFetchDiscardLabOk,
      quarantineReceiveFetchDiscardRefusePreviewLabOk,
      quarantineReceiveFetchDiscardRefuseExportLabOk,
      quarantineReceiveFetchDiscardRefuseFetchLabOk,
      quarantineReceiveFetchDiscardRefuseDiscardLabOk,
      quarantineReceiveFetchDiscardRefuseListLabOk,
      quarantineReceiveFetchDiscardRefusePreviewExportLabOk,
      quarantineReceiveFetchDiscardRefusePreviewExportListLabOk,
      quarantineReceiveFetchDiscardRefusePreviewExportListFetchLabOk,
      quarantineReceiveFetchDiscardRefusePreviewExportListFetchDiscardLabOk,
      quarantineReceiveFetchDiscardRefuseAllThenReReceiveLabOk,
      quarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardLabOk,
      quarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewLabOk,
      quarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportLabOk,
      quarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListLabOk,
      quarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListFetchLabOk,
      productionDhtPass: false,
      sfuVideoClaimable: false,
      multipartySyncClaimable: false,
      torDhtUnsupportedHonesty: true,
      operatorReleaseExePass: false,
    }),
  );

  if (!evaluation.labReady) {
    return {
      ok: false,
      classification: "Blocked",
      packagedDemoClaimable: false,
      operatorColdRunPass: false,
      evaluation,
      detail: evaluation.honesty,
    };
  }

  return {
    ok: true,
    classification: "Landed",
    packagedDemoClaimable: false,
    operatorColdRunPass: false,
    evaluation,
    detail: evaluation.honesty,
  };
};
