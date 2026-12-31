/**
 * D1 / D1.2 / D1.3 / D1.4 / D1.5 / D1.6 / D1.7 / D1.8 / D1.9 / D1.10 / D1.11 / D1.12 / D1.13 / D1.14 / D1.15 / D1.16 / D1.17 / D1.18 / D1.19 / D1.20 / D1.21 / D1.22 / D1.23 / D1.24 / D1.25 / D1.26 / D1.27 — remaster core-ops packaged demo readiness (L1).
 * packagedDemoClaimable true only when operatorReleaseExePass (#2086/#2087) · lab soak forces false.
 */

export type PackagedDemoCriterionId =
  | "demo_face_default"
  | "file_transfer_wire"
  | "multiparty_wire"
  | "sfu_video_session"
  | "groups_conference_sfu_wire"
  | "files_fetch_by_hash"
  | "files_offer_by_hash"
  | "groups_multiparty_peer_visibility"
  | "groups_conference_roster"
  | "groups_conference_end"
  | "groups_conference_restart"
  | "groups_conference_leave_member"
  | "groups_conference_join_member"
  | "groups_conference_leave_rejoin"
  | "groups_conference_full_refuse"
  | "groups_conference_ended_refuse"
  | "groups_conference_last_leave_end"
  | "groups_conference_restart_after_last_leave"
  | "groups_conference_leave_after_restart_after_last_leave"
  | "groups_conference_join_after_leave_after_restart_after_last_leave"
  | "groups_conference_leave_rejoin_after_restart_after_last_leave"
  | "groups_conference_full_refuse_after_restart_after_last_leave"
  | "groups_conference_ended_refuse_after_restart_after_last_leave"
  | "groups_conference_last_leave_end_after_restart_after_last_leave"
  | "groups_conference_restart_after_last_leave_end_after_restart_after_last_leave"
  | "groups_conference_leave_after_restart_after_last_leave_end_after_restart_after_last_leave"
  | "groups_conference_join_after_leave_after_restart_after_last_leave_end_after_restart_after_last_leave"
  | "groups_conference_leave_rejoin_after_restart_after_last_leave_end_after_restart_after_last_leave"
  | "groups_conference_full_refuse_after_restart_after_last_leave_end_after_restart_after_last_leave"
  | "groups_conference_ended_refuse_after_restart_after_last_leave_end_after_restart_after_last_leave"
  | "groups_conference_last_leave_end_after_restart_after_last_leave_end_after_restart_after_last_leave"
  | "quarantine_export_consent"
  | "quarantine_send_pointer"
  | "quarantine_receive_pointer"
  | "quarantine_receive_fetch_handoff"
  | "quarantine_receive_fetch_lab"
  | "quarantine_receive_fetch_export_lab"
  | "quarantine_receive_fetch_preview_lab"
  | "quarantine_receive_fetch_discard_lab"
  | "quarantine_receive_fetch_discard_refuse_preview_lab"
  | "quarantine_receive_fetch_discard_refuse_export_lab"
  | "quarantine_receive_fetch_discard_refuse_fetch_lab"
  | "quarantine_receive_fetch_discard_refuse_discard_lab"
  | "quarantine_receive_fetch_discard_refuse_list_lab"
  | "quarantine_receive_fetch_discard_refuse_preview_export_lab"
  | "quarantine_receive_fetch_discard_refuse_preview_export_list_lab"
  | "quarantine_receive_fetch_discard_refuse_preview_export_list_fetch_lab"
  | "quarantine_receive_fetch_discard_refuse_preview_export_list_fetch_discard_lab"
  | "quarantine_receive_fetch_discard_refuse_all_then_re_receive_lab"
  | "quarantine_receive_fetch_discard_refuse_all_then_re_receive_then_discard_lab"
  | "quarantine_receive_fetch_discard_refuse_all_then_re_receive_then_discard_refuse_preview_lab"
  | "quarantine_receive_fetch_discard_refuse_all_then_re_receive_then_discard_refuse_preview_export_lab"
  | "quarantine_receive_fetch_discard_refuse_all_then_re_receive_then_discard_refuse_preview_export_list_lab"
  | "quarantine_receive_fetch_discard_refuse_all_then_re_receive_then_discard_refuse_preview_export_list_fetch_lab"
  | "tor_dht_unsupported_honesty"
  | "pass_flags_false"
  | "operator_release_exe_smoke";

export type PackagedDemoCriterionState = "met" | "owed";

export type PackagedDemoCriterion = Readonly<{
  id: PackagedDemoCriterionId;
  label: string;
  state: PackagedDemoCriterionState;
  detail: string;
}>;

export type PackagedDemoReadinessInput = Readonly<{
  demoFaceDefaultOn: boolean;
  fileTransferWireBound: boolean;
  multipartyWireBound: boolean;
  sfuVideoSessionPorts: boolean;
  /** D1.2 — Groups→conference→SFU attach wire (R5o). */
  groupsConferenceSfuWire: boolean;
  /** D1.3 — Files Fetch-by-hash product path (G4d). */
  filesFetchByHash: boolean;
  /** D1.4 — Files Offer-by-hash product path (G4e). */
  filesOfferByHash: boolean;
  /** D1.3 — Groups multiparty peer-visibility CTA (R5p). */
  groupsMultipartyPeerVisibility: boolean;
  /** D1.5 — Groups conference roster prove (R5q). */
  groupsConferenceRoster: boolean;
  /** D1.6 — Groups conference end prove (R5r). */
  groupsConferenceEnd: boolean;
  /** D1.7 — Groups conference restart-after-end prove (R5s). */
  groupsConferenceRestart: boolean;
  /** D1.8 — Groups conference leave-member prove (R5t). */
  groupsConferenceLeaveMember: boolean;
  /** D1.9 — Groups conference join-member prove (R5u). */
  groupsConferenceJoinMember: boolean;
  /** D1.10 — Groups conference leave→rejoin prove (R5v). */
  groupsConferenceLeaveRejoin: boolean;
  /** D1.11 — Groups conference full-room refuse prove (R5w). */
  groupsConferenceFullRefuse: boolean;
  /** D1.12 — Groups conference ended-room refuse prove (R5x). */
  groupsConferenceEndedRefuse: boolean;
  /** D1.13 — Groups conference last-member leave ends prove (R5y). */
  groupsConferenceLastLeaveEnd: boolean;
  /** D1.14 — Groups conference restart after last-leave prove (R5z). */
  groupsConferenceRestartAfterLastLeave: boolean;
  /** D1.15 — Groups conference leave after restart-after-last-leave prove (R5aa). */
  groupsConferenceLeaveAfterRestartAfterLastLeave: boolean;
  /** D1.16 — Groups conference join after leave-after-restart-after-last-leave prove (R5ab). */
  groupsConferenceJoinAfterLeaveAfterRestartAfterLastLeave: boolean;
  /** D1.17 — Groups conference leave→rejoin after restart-after-last-leave prove (R5ac). */
  groupsConferenceLeaveRejoinAfterRestartAfterLastLeave: boolean;
  /** D1.18 — Groups conference full-refuse after restart-after-last-leave prove (R5ad). */
  groupsConferenceFullRefuseAfterRestartAfterLastLeave: boolean;
  /** D1.19 — Groups conference ended-refuse after restart-after-last-leave prove (R5ae). */
  groupsConferenceEndedRefuseAfterRestartAfterLastLeave: boolean;
  /** D1.20 — Groups conference last-leave-end after restart-after-last-leave prove (R5af). */
  groupsConferenceLastLeaveEndAfterRestartAfterLastLeave: boolean;
  /** D1.21 — Groups conference restart after last-leave-end after restart-after-last-leave prove (R5ag). */
  groupsConferenceRestartAfterLastLeaveEndAfterRestartAfterLastLeave: boolean;
  /** D1.22 — Groups conference leave after restart-after-last-leave-end-after-restart-after-last-leave prove (R5ah). */
  groupsConferenceLeaveAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave: boolean;
  /** D1.23 — Groups conference join after leave-after-restart-after-last-leave-end-after-restart-after-last-leave prove (R5ai). */
  groupsConferenceJoinAfterLeaveAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave: boolean;
  /** D1.24 — Groups conference leave→rejoin after restart-after-last-leave-end-after-restart-after-last-leave prove (R5aj). */
  groupsConferenceLeaveRejoinAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave: boolean;
  /** D1.25 — Groups conference full-refuse after restart-after-last-leave-end-after-restart-after-last-leave prove (R5ak). */
  groupsConferenceFullRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave: boolean;
  /** D1.26 — Groups conference ended-refuse after restart-after-last-leave-end-after-restart-after-last-leave prove (R5al). */
  groupsConferenceEndedRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave: boolean;
  /** D1.27 — Groups conference last-leave-end after restart-after-last-leave-end-after-restart-after-last-leave prove (R5am). */
  groupsConferenceLastLeaveEndAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave: boolean;
  /** D1.5 — Quarantine export-consent prove (G4f). */
  quarantineExportConsent: boolean;
  /** D1.6 — Quarantine send-pointer prove (G4g). */
  quarantineSendPointer: boolean;
  /** D1.7 — Quarantine receive-pointer prove (G4h). */
  quarantineReceivePointer: boolean;
  /** D1.8 — Quarantine receive→fetch-hash handoff (G4i). */
  quarantineReceiveFetchHandoff: boolean;
  /** D1.9 — Quarantine receive→fetch lab (G4j). */
  quarantineReceiveFetchLab: boolean;
  /** D1.10 — Quarantine receive→fetch→export lab (G4k). */
  quarantineReceiveFetchExportLab: boolean;
  /** D1.11 — Quarantine receive→fetch→preview lab (G4l). */
  quarantineReceiveFetchPreviewLab: boolean;
  /** D1.12 — Quarantine receive→fetch→discard lab (G4m). */
  quarantineReceiveFetchDiscardLab: boolean;
  /** D1.13 — Quarantine receive→fetch→discard→refuse-preview lab (G4n). */
  quarantineReceiveFetchDiscardRefusePreviewLab: boolean;
  /** D1.14 — Quarantine receive→fetch→discard→refuse-export lab (G4o). */
  quarantineReceiveFetchDiscardRefuseExportLab: boolean;
  /** D1.15 — Quarantine receive→fetch→discard→refuse-fetch lab (G4p). */
  quarantineReceiveFetchDiscardRefuseFetchLab: boolean;
  /** D1.16 — Quarantine receive→fetch→discard→refuse-discard lab (G4q). */
  quarantineReceiveFetchDiscardRefuseDiscardLab: boolean;
  /** D1.17 — Quarantine receive→fetch→discard→refuse-list lab (G4r). */
  quarantineReceiveFetchDiscardRefuseListLab: boolean;
  /** D1.18 — Quarantine receive→fetch→discard→refuse-preview+export lab (G4s). */
  quarantineReceiveFetchDiscardRefusePreviewExportLab: boolean;
  /** D1.19 — Quarantine receive→fetch→discard→refuse-preview+export+list lab (G4t). */
  quarantineReceiveFetchDiscardRefusePreviewExportListLab: boolean;
  /** D1.20 — Quarantine receive→fetch→discard→refuse-preview+export+list+fetch lab (G4u). */
  quarantineReceiveFetchDiscardRefusePreviewExportListFetchLab: boolean;
  /** D1.21 — Quarantine receive→fetch→discard→refuse-preview+export+list+fetch+discard lab (G4v). */
  quarantineReceiveFetchDiscardRefusePreviewExportListFetchDiscardLab: boolean;
  /** D1.22 — Quarantine receive→fetch→discard→refuse-all then re-receive lab (G4w). */
  quarantineReceiveFetchDiscardRefuseAllThenReReceiveLab: boolean;
  /** D1.23 — Quarantine receive→fetch→discard→refuse-all then re-receive then discard lab (G4x). */
  quarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardLab: boolean;
  /** D1.24 — Quarantine receive→fetch→discard→refuse-all then re-receive then discard→refuse-preview lab (G4y). */
  quarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewLab: boolean;
  /** D1.25 — Quarantine receive→fetch→discard→refuse-all then re-receive then discard→refuse-preview+export lab (G4z). */
  quarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportLab: boolean;
  /** D1.26 — Quarantine receive→fetch→discard→refuse-all then re-receive then discard→refuse-preview+export+list lab (G4aa). */
  quarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListLab: boolean;
  /** D1.27 — Quarantine receive→fetch→discard→refuse-all then re-receive then discard→refuse-preview+export+list+fetch lab (G4ab). */
  quarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListFetchLab: boolean;
  torDhtUnsupportedHonesty: boolean;
  productionDhtPass: boolean;
  sfuVideoClaimable: boolean;
  multipartySyncClaimable: boolean;
  /** #2086/#2087 — release-exe Operator §1–2 smoke. Lab soak must force false. */
  operatorReleaseExePass: boolean;
}>;

export type PackagedDemoReadiness = Readonly<{
  version: 1;
  /** True only when core-ops ready + operatorReleaseExePass (#2087 named). */
  packagedDemoClaimable: boolean;
  coreOpsReady: boolean;
  metCount: number;
  owedCount: number;
  criteria: ReadonlyArray<PackagedDemoCriterion>;
  honesty: string;
  verifyLadder: ReadonlyArray<string>;
}>;

export const PACKAGED_DEMO_VERIFY_LADDER = [
  "verify:u-demo",
  "verify:u4",
  "verify:g4-core",
  "verify:g4d",
  "verify:g4e",
  "verify:g4f",
  "verify:g4g",
  "verify:g4h",
  "verify:g4i",
  "verify:g4j",
  "verify:g4k",
  "verify:g4l",
  "verify:g4m",
  "verify:g4n",
  "verify:g4o",
  "verify:g4p",
  "verify:g4q",
  "verify:g4r",
  "verify:g4s",
  "verify:g4t",
  "verify:g4u",
  "verify:g4v",
  "verify:g4w",
  "verify:g4x",
  "verify:g4y",
  "verify:g4z",
  "verify:g4aa",
  "verify:g4ab",
  "verify:r5m",
  "verify:r5l",
  "verify:r5n",
  "verify:r5o",
  "verify:r5p",
  "verify:r5q",
  "verify:r5r",
  "verify:r5s",
  "verify:r5t",
  "verify:r5u",
  "verify:r5v",
  "verify:r5w",
  "verify:r5x",
  "verify:r5y",
  "verify:r5z",
  "verify:r5aa",
  "verify:r5ab",
  "verify:r5ac",
  "verify:r5ad",
  "verify:r5ae",
  "verify:r5af",
  "verify:r5ag",
  "verify:r5ah",
  "verify:r5ai",
  "verify:r5aj",
  "verify:r5ak",
  "verify:r5al",
  "verify:r5am",
  "verify:r6e",
  "verify:d1",
  "verify:d1-cold",
  "verify:d1-2",
  "verify:d1-3",
  "verify:d1-4",
  "verify:d1-5",
  "verify:d1-6",
  "verify:d1-7",
  "verify:d1-8",
  "verify:d1-9",
  "verify:d1-10",
  "verify:d1-11",
  "verify:d1-12",
  "verify:d1-13",
  "verify:d1-14",
  "verify:d1-15",
  "verify:d1-16",
  "verify:d1-17",
  "verify:d1-18",
  "verify:d1-19",
  "verify:d1-20",
  "verify:d1-21",
  "verify:d1-22",
  "verify:d1-23",
  "verify:d1-24",
  "verify:d1-25",
  "verify:d1-26",
  "verify:d1-27",
] as const;

export const remasterPackagedDemoReadinessInput = (
  overrides?: Partial<PackagedDemoReadinessInput>,
): PackagedDemoReadinessInput => ({
  demoFaceDefaultOn: true,
  fileTransferWireBound: true,
  multipartyWireBound: true,
  sfuVideoSessionPorts: true,
  groupsConferenceSfuWire: true,
  filesFetchByHash: true,
  filesOfferByHash: true,
  groupsMultipartyPeerVisibility: true,
  groupsConferenceRoster: true,
  groupsConferenceEnd: true,
  groupsConferenceRestart: true,
  groupsConferenceLeaveMember: true,
  groupsConferenceJoinMember: true,
  groupsConferenceLeaveRejoin: true,
  groupsConferenceFullRefuse: true,
  groupsConferenceEndedRefuse: true,
  groupsConferenceLastLeaveEnd: true,
  groupsConferenceRestartAfterLastLeave: true,
  groupsConferenceLeaveAfterRestartAfterLastLeave: true,
  groupsConferenceJoinAfterLeaveAfterRestartAfterLastLeave: true,
  groupsConferenceLeaveRejoinAfterRestartAfterLastLeave: true,
  groupsConferenceFullRefuseAfterRestartAfterLastLeave: true,
  groupsConferenceEndedRefuseAfterRestartAfterLastLeave: true,
  groupsConferenceLastLeaveEndAfterRestartAfterLastLeave: true,
  groupsConferenceRestartAfterLastLeaveEndAfterRestartAfterLastLeave: true,
  groupsConferenceLeaveAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave: true,
  groupsConferenceJoinAfterLeaveAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave: true,
  groupsConferenceLeaveRejoinAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave: true,
  groupsConferenceFullRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave: true,
  groupsConferenceEndedRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave: true,
  groupsConferenceLastLeaveEndAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave: true,
  quarantineExportConsent: true,
  quarantineSendPointer: true,
  quarantineReceivePointer: true,
  quarantineReceiveFetchHandoff: true,
  quarantineReceiveFetchLab: true,
  quarantineReceiveFetchExportLab: true,
  quarantineReceiveFetchPreviewLab: true,
  quarantineReceiveFetchDiscardLab: true,
  quarantineReceiveFetchDiscardRefusePreviewLab: true,
  quarantineReceiveFetchDiscardRefuseExportLab: true,
  quarantineReceiveFetchDiscardRefuseFetchLab: true,
  quarantineReceiveFetchDiscardRefuseDiscardLab: true,
  quarantineReceiveFetchDiscardRefuseListLab: true,
  quarantineReceiveFetchDiscardRefusePreviewExportLab: true,
  quarantineReceiveFetchDiscardRefusePreviewExportListLab: true,
  quarantineReceiveFetchDiscardRefusePreviewExportListFetchLab: true,
  quarantineReceiveFetchDiscardRefusePreviewExportListFetchDiscardLab: true,
  quarantineReceiveFetchDiscardRefuseAllThenReReceiveLab: true,
  quarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardLab: true,
  quarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewLab: true,
  quarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportLab: true,
  quarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListLab: true,
  quarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListFetchLab: true,
  torDhtUnsupportedHonesty: true,
  productionDhtPass: false,
  sfuVideoClaimable: false,
  multipartySyncClaimable: false,
  /** Named ask #2087 after release-exe Operator §1–2 (#2086). */
  operatorReleaseExePass: true,
  ...overrides,
});

export const evaluatePackagedDemoReadiness = (
  input: PackagedDemoReadinessInput,
): PackagedDemoReadiness => {
  const passFlagsFalse = input.productionDhtPass === false
    && input.sfuVideoClaimable === false
    && input.multipartySyncClaimable === false;

  const criteria: PackagedDemoCriterion[] = [
    {
      id: "demo_face_default",
      label: "Demo face default on",
      state: input.demoFaceDefaultOn ? "met" : "owed",
      detail: input.demoFaceDefaultOn
        ? "Copy chrome + lab soak panels hidden"
        : "Demo face off — stranger face cluttered",
    },
    {
      id: "file_transfer_wire",
      label: "File transfer remaster wire",
      state: input.fileTransferWireBound ? "met" : "owed",
      detail: input.fileTransferWireBound
        ? "casBlobTransport bound · DHT unsupported"
        : "casBlobTransport unbound",
    },
    {
      id: "multiparty_wire",
      label: "Multiparty remaster wire",
      state: input.multipartyWireBound ? "met" : "owed",
      detail: input.multipartyWireBound
        ? "remasterPorts bound · Pass not claimed"
        : "Multiparty wire unbound",
    },
    {
      id: "sfu_video_session",
      label: "SFU video session ports",
      state: input.sfuVideoSessionPorts ? "met" : "owed",
      detail: input.sfuVideoSessionPorts
        ? "setVideoAttached present · SFU video Pass not claimed"
        : "SFU session ports owed",
    },
    {
      id: "groups_conference_sfu_wire",
      label: "Groups→conference→SFU attach (R5o)",
      state: input.groupsConferenceSfuWire ? "met" : "owed",
      detail: input.groupsConferenceSfuWire
        ? "startConferenceFromGroupWithSfuVideo · SFU video Pass not claimed"
        : "Groups conference→SFU wire owed",
    },
    {
      id: "files_fetch_by_hash",
      label: "Files Fetch-by-hash (G4d)",
      state: input.filesFetchByHash ? "met" : "owed",
      detail: input.filesFetchByHash
        ? "storage-fetch-cas · productionDhtPass false"
        : "Files Fetch-by-hash owed",
    },
    {
      id: "files_offer_by_hash",
      label: "Files Offer-by-hash (G4e)",
      state: input.filesOfferByHash ? "met" : "owed",
      detail: input.filesOfferByHash
        ? "quarantine-offer-cas-hash · productionDhtPass false"
        : "Files Offer-by-hash owed",
    },
    {
      id: "groups_multiparty_peer_visibility",
      label: "Groups multiparty peer-visibility (R5p)",
      state: input.groupsMultipartyPeerVisibility ? "met" : "owed",
      detail: input.groupsMultipartyPeerVisibility
        ? "proveGroupsMultipartyPeerVisibility · Pass not claimed"
        : "Groups peer-visibility CTA owed",
    },
    {
      id: "groups_conference_roster",
      label: "Groups conference roster prove (R5q)",
      state: input.groupsConferenceRoster ? "met" : "owed",
      detail: input.groupsConferenceRoster
        ? "groups-prove-conference-roster · SFU video Pass not claimed"
        : "Groups conference roster prove owed",
    },
    {
      id: "groups_conference_end",
      label: "Groups conference end prove (R5r)",
      state: input.groupsConferenceEnd ? "met" : "owed",
      detail: input.groupsConferenceEnd
        ? "groups-end-voice-conference · SFU video Pass not claimed"
        : "Groups conference end prove owed",
    },
    {
      id: "groups_conference_restart",
      label: "Groups conference restart-after-end (R5s)",
      state: input.groupsConferenceRestart ? "met" : "owed",
      detail: input.groupsConferenceRestart
        ? "groups-restart-voice-conference · SFU video Pass not claimed"
        : "Groups conference restart prove owed",
    },
    {
      id: "groups_conference_leave_member",
      label: "Groups conference leave-member (R5t)",
      state: input.groupsConferenceLeaveMember ? "met" : "owed",
      detail: input.groupsConferenceLeaveMember
        ? "groups-leave-conference-member · SFU video Pass not claimed"
        : "Groups conference leave-member prove owed",
    },
    {
      id: "groups_conference_join_member",
      label: "Groups conference join-member (R5u)",
      state: input.groupsConferenceJoinMember ? "met" : "owed",
      detail: input.groupsConferenceJoinMember
        ? "groups-join-conference-member · SFU video Pass not claimed"
        : "Groups conference join-member prove owed",
    },
    {
      id: "groups_conference_leave_rejoin",
      label: "Groups conference leave→rejoin (R5v)",
      state: input.groupsConferenceLeaveRejoin ? "met" : "owed",
      detail: input.groupsConferenceLeaveRejoin
        ? "groups-leave-rejoin-conference-member · SFU video Pass not claimed"
        : "Groups conference leave→rejoin prove owed",
    },
    {
      id: "groups_conference_full_refuse",
      label: "Groups conference full-room refuse (R5w)",
      state: input.groupsConferenceFullRefuse ? "met" : "owed",
      detail: input.groupsConferenceFullRefuse
        ? "groups-prove-conference-full-refuse · SFU video Pass not claimed"
        : "Groups conference full-room refuse prove owed",
    },
    {
      id: "groups_conference_ended_refuse",
      label: "Groups conference ended-room refuse (R5x)",
      state: input.groupsConferenceEndedRefuse ? "met" : "owed",
      detail: input.groupsConferenceEndedRefuse
        ? "groups-prove-conference-ended-refuse · SFU video Pass not claimed"
        : "Groups conference ended-room refuse prove owed",
    },
    {
      id: "groups_conference_last_leave_end",
      label: "Groups conference last-leave ends (R5y)",
      state: input.groupsConferenceLastLeaveEnd ? "met" : "owed",
      detail: input.groupsConferenceLastLeaveEnd
        ? "groups-prove-conference-last-leave-end · SFU video Pass not claimed"
        : "Groups conference last-leave ends prove owed",
    },
    {
      id: "groups_conference_restart_after_last_leave",
      label: "Groups conference restart after last-leave (R5z)",
      state: input.groupsConferenceRestartAfterLastLeave ? "met" : "owed",
      detail: input.groupsConferenceRestartAfterLastLeave
        ? "groups-prove-conference-restart-after-last-leave · SFU video Pass not claimed"
        : "Groups conference restart after last-leave prove owed",
    },
    {
      id: "groups_conference_leave_after_restart_after_last_leave",
      label: "Groups conference leave after restart-after-last-leave (R5aa)",
      state: input.groupsConferenceLeaveAfterRestartAfterLastLeave ? "met" : "owed",
      detail: input.groupsConferenceLeaveAfterRestartAfterLastLeave
        ? "groups-prove-conference-leave-after-restart-after-last-leave · SFU video Pass not claimed"
        : "Groups conference leave after restart-after-last-leave prove owed",
    },
    {
      id: "groups_conference_join_after_leave_after_restart_after_last_leave",
      label: "Groups conference join after leave-after-restart-after-last-leave (R5ab)",
      state: input.groupsConferenceJoinAfterLeaveAfterRestartAfterLastLeave ? "met" : "owed",
      detail: input.groupsConferenceJoinAfterLeaveAfterRestartAfterLastLeave
        ? "groups-prove-conference-join-after-leave-after-restart-after-last-leave · SFU video Pass not claimed"
        : "Groups conference join after leave-after-restart-after-last-leave prove owed",
    },
    {
      id: "groups_conference_leave_rejoin_after_restart_after_last_leave",
      label: "Groups conference leave→rejoin after restart-after-last-leave (R5ac)",
      state: input.groupsConferenceLeaveRejoinAfterRestartAfterLastLeave ? "met" : "owed",
      detail: input.groupsConferenceLeaveRejoinAfterRestartAfterLastLeave
        ? "groups-prove-conference-leave-rejoin-after-restart-after-last-leave · SFU video Pass not claimed"
        : "Groups conference leave→rejoin after restart-after-last-leave prove owed",
    },
    {
      id: "groups_conference_full_refuse_after_restart_after_last_leave",
      label: "Groups conference full-refuse after restart-after-last-leave (R5ad)",
      state: input.groupsConferenceFullRefuseAfterRestartAfterLastLeave ? "met" : "owed",
      detail: input.groupsConferenceFullRefuseAfterRestartAfterLastLeave
        ? "groups-prove-conference-full-refuse-after-restart-after-last-leave · SFU video Pass not claimed"
        : "Groups conference full-refuse after restart-after-last-leave prove owed",
    },
    {
      id: "groups_conference_ended_refuse_after_restart_after_last_leave",
      label: "Groups conference ended-refuse after restart-after-last-leave (R5ae)",
      state: input.groupsConferenceEndedRefuseAfterRestartAfterLastLeave ? "met" : "owed",
      detail: input.groupsConferenceEndedRefuseAfterRestartAfterLastLeave
        ? "groups-prove-conference-ended-refuse-after-restart-after-last-leave · SFU video Pass not claimed"
        : "Groups conference ended-refuse after restart-after-last-leave prove owed",
    },
    {
      id: "groups_conference_last_leave_end_after_restart_after_last_leave",
      label: "Groups conference last-leave-end after restart-after-last-leave (R5af)",
      state: input.groupsConferenceLastLeaveEndAfterRestartAfterLastLeave ? "met" : "owed",
      detail: input.groupsConferenceLastLeaveEndAfterRestartAfterLastLeave
        ? "groups-prove-conference-last-leave-end-after-restart-after-last-leave · SFU video Pass not claimed"
        : "Groups conference last-leave-end after restart-after-last-leave prove owed",
    },
    {
      id: "groups_conference_restart_after_last_leave_end_after_restart_after_last_leave",
      label: "Groups conference restart after last-leave-end after restart-after-last-leave (R5ag)",
      state: input.groupsConferenceRestartAfterLastLeaveEndAfterRestartAfterLastLeave ? "met" : "owed",
      detail: input.groupsConferenceRestartAfterLastLeaveEndAfterRestartAfterLastLeave
        ? "groups-prove-conference-restart-after-last-leave-end-after-restart-after-last-leave · SFU video Pass not claimed"
        : "Groups conference restart after last-leave-end after restart-after-last-leave prove owed",
    },
    {
      id: "groups_conference_leave_after_restart_after_last_leave_end_after_restart_after_last_leave",
      label: "Groups conference leave after restart-after-last-leave-end-after-restart-after-last-leave (R5ah)",
      state: input.groupsConferenceLeaveAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave ? "met" : "owed",
      detail: input.groupsConferenceLeaveAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave
        ? "groups-prove-conference-leave-after-restart-after-last-leave-end-after-restart-after-last-leave · SFU video Pass not claimed"
        : "Groups conference leave after restart-after-last-leave-end-after-restart-after-last-leave prove owed",
    },
    {
      id: "groups_conference_join_after_leave_after_restart_after_last_leave_end_after_restart_after_last_leave",
      label: "Groups conference join after leave-after-restart-after-last-leave-end-after-restart-after-last-leave (R5ai)",
      state: input.groupsConferenceJoinAfterLeaveAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave ? "met" : "owed",
      detail: input.groupsConferenceJoinAfterLeaveAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave
        ? "groups-prove-conference-join-after-leave-after-restart-after-last-leave-end-after-restart-after-last-leave · SFU video Pass not claimed"
        : "Groups conference join after leave-after-restart-after-last-leave-end-after-restart-after-last-leave prove owed",
    },
    {
      id: "groups_conference_leave_rejoin_after_restart_after_last_leave_end_after_restart_after_last_leave",
      label: "Groups conference leave→rejoin after restart-after-last-leave-end-after-restart-after-last-leave (R5aj)",
      state: input.groupsConferenceLeaveRejoinAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave ? "met" : "owed",
      detail: input.groupsConferenceLeaveRejoinAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave
        ? "groups-prove-conference-leave-rejoin-after-restart-after-last-leave-end-after-restart-after-last-leave · SFU video Pass not claimed"
        : "Groups conference leave→rejoin after restart-after-last-leave-end-after-restart-after-last-leave prove owed",
    },
    {
      id: "groups_conference_full_refuse_after_restart_after_last_leave_end_after_restart_after_last_leave",
      label: "Groups conference full-refuse after restart-after-last-leave-end-after-restart-after-last-leave (R5ak)",
      state: input.groupsConferenceFullRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave ? "met" : "owed",
      detail: input.groupsConferenceFullRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave
        ? "groups-prove-conference-full-refuse-after-restart-after-last-leave-end-after-restart-after-last-leave · SFU video Pass not claimed"
        : "Groups conference full-refuse after restart-after-last-leave-end-after-restart-after-last-leave prove owed",
    },
    {
      id: "groups_conference_ended_refuse_after_restart_after_last_leave_end_after_restart_after_last_leave",
      label: "Groups conference ended-refuse after restart-after-last-leave-end-after-restart-after-last-leave (R5al)",
      state: input.groupsConferenceEndedRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave ? "met" : "owed",
      detail: input.groupsConferenceEndedRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave
        ? "groups-prove-conference-ended-refuse-after-restart-after-last-leave-end-after-restart-after-last-leave · SFU video Pass not claimed"
        : "Groups conference ended-refuse after restart-after-last-leave-end-after-restart-after-last-leave prove owed",
    },
    {
      id: "groups_conference_last_leave_end_after_restart_after_last_leave_end_after_restart_after_last_leave",
      label: "Groups conference last-leave-end after restart-after-last-leave-end-after-restart-after-last-leave (R5am)",
      state: input.groupsConferenceLastLeaveEndAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave ? "met" : "owed",
      detail: input.groupsConferenceLastLeaveEndAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave
        ? "groups-prove-conference-last-leave-end-after-restart-after-last-leave-end-after-restart-after-last-leave · SFU video Pass not claimed"
        : "Groups conference last-leave-end after restart-after-last-leave-end-after-restart-after-last-leave prove owed",
    },
    {
      id: "quarantine_export_consent",
      label: "Quarantine export-consent prove (G4f)",
      state: input.quarantineExportConsent ? "met" : "owed",
      detail: input.quarantineExportConsent
        ? "quarantine-prove-export-consent · AV invent not claimed"
        : "Quarantine export-consent prove owed",
    },
    {
      id: "quarantine_send_pointer",
      label: "Quarantine send-pointer prove (G4g)",
      state: input.quarantineSendPointer ? "met" : "owed",
      detail: input.quarantineSendPointer
        ? "quarantine-prove-send-pointer · wire self-send Pass not claimed"
        : "Quarantine send-pointer prove owed",
    },
    {
      id: "quarantine_receive_pointer",
      label: "Quarantine receive-pointer prove (G4h)",
      state: input.quarantineReceivePointer ? "met" : "owed",
      detail: input.quarantineReceivePointer
        ? "quarantine-prove-receive-pointer · wire receive Pass not claimed"
        : "Quarantine receive-pointer prove owed",
    },
    {
      id: "quarantine_receive_fetch_handoff",
      label: "Quarantine receive→fetch-hash handoff (G4i)",
      state: input.quarantineReceiveFetchHandoff ? "met" : "owed",
      detail: input.quarantineReceiveFetchHandoff
        ? "quarantine-prove-receive-fetch-handoff · didNotFetch · productionDhtPass false"
        : "Quarantine receive→fetch handoff prove owed",
    },
    {
      id: "quarantine_receive_fetch_lab",
      label: "Quarantine receive→fetch lab (G4j)",
      state: input.quarantineReceiveFetchLab ? "met" : "owed",
      detail: input.quarantineReceiveFetchLab
        ? "quarantine-prove-receive-fetch-lab · labDidFetch · productionDhtPass false"
        : "Quarantine receive→fetch lab prove owed",
    },
    {
      id: "quarantine_receive_fetch_export_lab",
      label: "Quarantine receive→fetch→export lab (G4k)",
      state: input.quarantineReceiveFetchExportLab ? "met" : "owed",
      detail: input.quarantineReceiveFetchExportLab
        ? "quarantine-prove-receive-fetch-export-lab · labDidFetch · exportedWithConsent · productionDhtPass false"
        : "Quarantine receive→fetch→export lab prove owed",
    },
    {
      id: "quarantine_receive_fetch_preview_lab",
      label: "Quarantine receive→fetch→preview lab (G4l)",
      state: input.quarantineReceiveFetchPreviewLab ? "met" : "owed",
      detail: input.quarantineReceiveFetchPreviewLab
        ? "quarantine-prove-receive-fetch-preview-lab · labDidFetch · previewOk · productionDhtPass false"
        : "Quarantine receive→fetch→preview lab prove owed",
    },
    {
      id: "quarantine_receive_fetch_discard_lab",
      label: "Quarantine receive→fetch→discard lab (G4m)",
      state: input.quarantineReceiveFetchDiscardLab ? "met" : "owed",
      detail: input.quarantineReceiveFetchDiscardLab
        ? "quarantine-prove-receive-fetch-discard-lab · labDidFetch · discarded · productionDhtPass false"
        : "Quarantine receive→fetch→discard lab prove owed",
    },
    {
      id: "quarantine_receive_fetch_discard_refuse_preview_lab",
      label: "Quarantine receive→fetch→discard→refuse-preview lab (G4n)",
      state: input.quarantineReceiveFetchDiscardRefusePreviewLab ? "met" : "owed",
      detail: input.quarantineReceiveFetchDiscardRefusePreviewLab
        ? "quarantine-prove-receive-fetch-discard-refuse-preview-lab · labDidFetch · discarded · previewRefused · productionDhtPass false"
        : "Quarantine receive→fetch→discard→refuse-preview lab prove owed",
    },
    {
      id: "quarantine_receive_fetch_discard_refuse_export_lab",
      label: "Quarantine receive→fetch→discard→refuse-export lab (G4o)",
      state: input.quarantineReceiveFetchDiscardRefuseExportLab ? "met" : "owed",
      detail: input.quarantineReceiveFetchDiscardRefuseExportLab
        ? "quarantine-prove-receive-fetch-discard-refuse-export-lab · labDidFetch · discarded · exportRefused · productionDhtPass false"
        : "Quarantine receive→fetch→discard→refuse-export lab prove owed",
    },
    {
      id: "quarantine_receive_fetch_discard_refuse_fetch_lab",
      label: "Quarantine receive→fetch→discard→refuse-fetch lab (G4p)",
      state: input.quarantineReceiveFetchDiscardRefuseFetchLab ? "met" : "owed",
      detail: input.quarantineReceiveFetchDiscardRefuseFetchLab
        ? "quarantine-prove-receive-fetch-discard-refuse-fetch-lab · labDidFetch · discarded · fetchRefused · productionDhtPass false"
        : "Quarantine receive→fetch→discard→refuse-fetch lab prove owed",
    },
    {
      id: "quarantine_receive_fetch_discard_refuse_discard_lab",
      label: "Quarantine receive→fetch→discard→refuse-discard lab (G4q)",
      state: input.quarantineReceiveFetchDiscardRefuseDiscardLab ? "met" : "owed",
      detail: input.quarantineReceiveFetchDiscardRefuseDiscardLab
        ? "quarantine-prove-receive-fetch-discard-refuse-discard-lab · labDidFetch · discarded · discardRefused · productionDhtPass false"
        : "Quarantine receive→fetch→discard→refuse-discard lab prove owed",
    },
    {
      id: "quarantine_receive_fetch_discard_refuse_list_lab",
      label: "Quarantine receive→fetch→discard→refuse-list lab (G4r)",
      state: input.quarantineReceiveFetchDiscardRefuseListLab ? "met" : "owed",
      detail: input.quarantineReceiveFetchDiscardRefuseListLab
        ? "quarantine-prove-receive-fetch-discard-refuse-list-lab · labDidFetch · discarded · listRefused · productionDhtPass false"
        : "Quarantine receive→fetch→discard→refuse-list lab prove owed",
    },
    {
      id: "quarantine_receive_fetch_discard_refuse_preview_export_lab",
      label: "Quarantine receive→fetch→discard→refuse-preview+export lab (G4s)",
      state: input.quarantineReceiveFetchDiscardRefusePreviewExportLab ? "met" : "owed",
      detail: input.quarantineReceiveFetchDiscardRefusePreviewExportLab
        ? "quarantine-prove-receive-fetch-discard-refuse-preview-export-lab · labDidFetch · discarded · previewRefused · exportRefused · productionDhtPass false"
        : "Quarantine receive→fetch→discard→refuse-preview+export lab prove owed",
    },
    {
      id: "quarantine_receive_fetch_discard_refuse_preview_export_list_lab",
      label: "Quarantine receive→fetch→discard→refuse-preview+export+list lab (G4t)",
      state: input.quarantineReceiveFetchDiscardRefusePreviewExportListLab ? "met" : "owed",
      detail: input.quarantineReceiveFetchDiscardRefusePreviewExportListLab
        ? "quarantine-prove-receive-fetch-discard-refuse-preview-export-list-lab · labDidFetch · discarded · previewRefused · exportRefused · listRefused · productionDhtPass false"
        : "Quarantine receive→fetch→discard→refuse-preview+export+list lab prove owed",
    },
    {
      id: "quarantine_receive_fetch_discard_refuse_preview_export_list_fetch_lab",
      label: "Quarantine receive→fetch→discard→refuse-preview+export+list+fetch lab (G4u)",
      state: input.quarantineReceiveFetchDiscardRefusePreviewExportListFetchLab ? "met" : "owed",
      detail: input.quarantineReceiveFetchDiscardRefusePreviewExportListFetchLab
        ? "quarantine-prove-receive-fetch-discard-refuse-preview-export-list-fetch-lab · labDidFetch · discarded · previewRefused · exportRefused · listRefused · fetchRefused · productionDhtPass false"
        : "Quarantine receive→fetch→discard→refuse-preview+export+list+fetch lab prove owed",
    },
    {
      id: "quarantine_receive_fetch_discard_refuse_preview_export_list_fetch_discard_lab",
      label: "Quarantine receive→fetch→discard→refuse-preview+export+list+fetch+discard lab (G4v)",
      state: input.quarantineReceiveFetchDiscardRefusePreviewExportListFetchDiscardLab ? "met" : "owed",
      detail: input.quarantineReceiveFetchDiscardRefusePreviewExportListFetchDiscardLab
        ? "quarantine-prove-receive-fetch-discard-refuse-preview-export-list-fetch-discard-lab · labDidFetch · discarded · previewRefused · exportRefused · listRefused · fetchRefused · discardRefused · productionDhtPass false"
        : "Quarantine receive→fetch→discard→refuse-preview+export+list+fetch+discard lab prove owed",
    },
    {
      id: "quarantine_receive_fetch_discard_refuse_all_then_re_receive_lab",
      label: "Quarantine receive→fetch→discard→refuse-all then re-receive lab (G4w)",
      state: input.quarantineReceiveFetchDiscardRefuseAllThenReReceiveLab ? "met" : "owed",
      detail: input.quarantineReceiveFetchDiscardRefuseAllThenReReceiveLab
        ? "quarantine-prove-receive-fetch-discard-refuse-all-then-re-receive-lab · refusedAll · cycled · labDidFetch · productionDhtPass false"
        : "Quarantine receive→fetch→discard→refuse-all then re-receive lab prove owed",
    },
    {
      id: "quarantine_receive_fetch_discard_refuse_all_then_re_receive_then_discard_lab",
      label: "Quarantine receive→fetch→discard→refuse-all then re-receive then discard lab (G4x)",
      state: input.quarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardLab ? "met" : "owed",
      detail: input.quarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardLab
        ? "quarantine-prove-receive-fetch-discard-refuse-all-then-re-receive-then-discard-lab · refusedAll · cycled · labDidFetch · discarded · productionDhtPass false"
        : "Quarantine receive→fetch→discard→refuse-all then re-receive then discard lab prove owed",
    },
    {
      id: "quarantine_receive_fetch_discard_refuse_all_then_re_receive_then_discard_refuse_preview_lab",
      label: "Quarantine receive→fetch→discard→refuse-all then re-receive then discard→refuse-preview lab (G4y)",
      state: input.quarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewLab ? "met" : "owed",
      detail: input.quarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewLab
        ? "quarantine-prove-receive-fetch-discard-refuse-all-then-re-receive-then-discard-refuse-preview-lab · refusedAll · cycled · labDidFetch · discarded · previewRefused · productionDhtPass false"
        : "Quarantine receive→fetch→discard→refuse-all then re-receive then discard→refuse-preview lab prove owed",
    },
    {
      id: "quarantine_receive_fetch_discard_refuse_all_then_re_receive_then_discard_refuse_preview_export_lab",
      label: "Quarantine receive→fetch→discard→refuse-all then re-receive then discard→refuse-preview+export lab (G4z)",
      state: input.quarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportLab ? "met" : "owed",
      detail: input.quarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportLab
        ? "quarantine-prove-receive-fetch-discard-refuse-all-then-re-receive-then-discard-refuse-preview-lab · refusedAll · cycled · labDidFetch · discarded · previewRefused · exportRefused · productionDhtPass false"
        : "Quarantine receive→fetch→discard→refuse-all then re-receive then discard→refuse-preview+export lab prove owed",
    },
    {
      id: "quarantine_receive_fetch_discard_refuse_all_then_re_receive_then_discard_refuse_preview_export_list_lab",
      label: "Quarantine receive→fetch→discard→refuse-all then re-receive then discard→refuse-preview+export+list lab (G4aa)",
      state: input.quarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListLab ? "met" : "owed",
      detail: input.quarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListLab
        ? "quarantine-prove-receive-fetch-discard-refuse-all-then-re-receive-then-discard-refuse-preview-export-list-lab · refusedAll · cycled · labDidFetch · discarded · previewRefused · exportRefused · listRefused · productionDhtPass false"
        : "Quarantine receive→fetch→discard→refuse-all then re-receive then discard→refuse-preview+export+list lab prove owed",
    },
    {
      id: "quarantine_receive_fetch_discard_refuse_all_then_re_receive_then_discard_refuse_preview_export_list_fetch_lab",
      label: "Quarantine receive→fetch→discard→refuse-all then re-receive then discard→refuse-preview+export+list+fetch lab (G4ab)",
      state: input.quarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListFetchLab ? "met" : "owed",
      detail: input.quarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListFetchLab
        ? "quarantine-prove-receive-fetch-discard-refuse-all-then-re-receive-then-discard-refuse-preview-export-list-fetch-lab · refusedAll · cycled · labDidFetch · discarded · previewRefused · exportRefused · listRefused · fetchRefused · productionDhtPass false"
        : "Quarantine receive→fetch→discard→refuse-all then re-receive then discard→refuse-preview+export+list+fetch lab prove owed",
    },
    {
      id: "tor_dht_unsupported_honesty",
      label: "Tor/DHT unsupported honesty",
      state: input.torDhtUnsupportedHonesty ? "met" : "owed",
      detail: input.torDhtUnsupportedHonesty
        ? "Unsupported this release (not Verified invent)"
        : "Honesty owed",
    },
    {
      id: "pass_flags_false",
      label: "Hard Pass flags stay false",
      state: passFlagsFalse ? "met" : "owed",
      detail: passFlagsFalse
        ? "productionDhtPass / sfuVideoClaimable / multipartySyncClaimable false"
        : "A Pass flag was invent-true — refuse demo readiness",
    },
    {
      id: "operator_release_exe_smoke",
      label: "Operator release-exe smoke (#2086)",
      state: input.operatorReleaseExePass ? "met" : "owed",
      detail: input.operatorReleaseExePass
        ? "Release-exe create→shell · Chats/Trust/Groups/Files · Tor/DHT still unsupported"
        : "Release-exe Operator §1–2 owed · lab soak ≠ Pass",
    },
  ];

  const metCount = criteria.filter((row) => row.state === "met").length;
  const owedCount = criteria.filter((row) => row.state === "owed").length;
  /** Release-exe smoke gates Pass only — lab soak may leave it owed. */
  const ladderOwedCount = criteria.filter(
    (row) => row.id !== "operator_release_exe_smoke" && row.state === "owed",
  ).length;
  const coreOpsReady = ladderOwedCount === 0;
  const packagedDemoClaimable = coreOpsReady && input.operatorReleaseExePass;

  return {
    version: 1,
    packagedDemoClaimable,
    coreOpsReady,
    metCount,
    owedCount,
    criteria,
    honesty: packagedDemoClaimable
      ? "Packaged demo Pass claimable · release-exe Operator §1–2 Landed (#2086/#2087) · Tor Verified / productionDhtPass / SFU video / multiparty sync still false"
      : coreOpsReady
        ? "Core-ops demo ladder ready · packaged demo Pass not claimed · release-exe operator owed · Tor/DHT unsupported this release"
        : `Core-ops demo ladder incomplete (${owedCount} owed) · packaged demo Pass not claimed`,
    verifyLadder: [...PACKAGED_DEMO_VERIFY_LADDER],
  };
};
