import { describe, expect, it } from "vitest";
import {
  evaluateOperatorColdRun,
  remasterOperatorColdRunInput,
  runOperatorColdRunLabSoak,
} from "./operator-cold-run";

describe("D1.1 operator cold-run", () => {
  it("defaults are lab ready · Pass claimable after #2087", () => {
    const evaluation = evaluateOperatorColdRun(remasterOperatorColdRunInput());
    expect(evaluation.labReady).toBe(true);
    expect(evaluation.packagedDemoClaimable).toBe(true);
    expect(evaluation.operatorColdRunPass).toBe(true);
    expect(evaluation.honesty).toContain("Pass claimable");
  });

  it("lab soak override keeps Pass false", () => {
    const evaluation = evaluateOperatorColdRun(
      remasterOperatorColdRunInput({ operatorReleaseExePass: false }),
    );
    expect(evaluation.labReady).toBe(true);
    expect(evaluation.packagedDemoClaimable).toBe(false);
    expect(evaluation.operatorColdRunPass).toBe(false);
    expect(evaluation.honesty).toContain("Pass not claimed");
  });

  it("invent Pass flag refuses lab ready", () => {
    const evaluation = evaluateOperatorColdRun(
      remasterOperatorColdRunInput({ multipartySyncClaimable: true }),
    );
    expect(evaluation.labReady).toBe(false);
    expect(evaluation.operatorColdRunPass).toBe(false);
  });

  it("lab soak lands without claiming Pass", async () => {
    const result = await runOperatorColdRunLabSoak();
    expect(result.ok).toBe(true);
    expect(result.classification).toBe("Landed");
    expect(result.packagedDemoClaimable).toBe(false);
    expect(result.operatorColdRunPass).toBe(false);
    expect(result.evaluation.labReady).toBe(true);
    expect(
      result.evaluation.criteria.some(
        (row) => row.id === "groups_conference_sfu_ok" && row.state === "met",
      ),
    ).toBe(true);
    expect(
      result.evaluation.criteria.some(
        (row) => row.id === "files_fetch_by_hash_ok" && row.state === "met",
      ),
    ).toBe(true);
    expect(
      result.evaluation.criteria.some(
        (row) => row.id === "files_offer_by_hash_ok" && row.state === "met",
      ),
    ).toBe(true);
    expect(
      result.evaluation.criteria.some(
        (row) => row.id === "groups_multiparty_peer_visibility_ok" && row.state === "met",
      ),
    ).toBe(true);
    expect(
      result.evaluation.criteria.some(
        (row) => row.id === "groups_conference_roster_ok" && row.state === "met",
      ),
    ).toBe(true);
    expect(
      result.evaluation.criteria.some(
        (row) => row.id === "quarantine_export_consent_ok" && row.state === "met",
      ),
    ).toBe(true);
    expect(
      result.evaluation.criteria.some(
        (row) => row.id === "groups_conference_end_ok" && row.state === "met",
      ),
    ).toBe(true);
    expect(
      result.evaluation.criteria.some(
        (row) => row.id === "quarantine_send_pointer_ok" && row.state === "met",
      ),
    ).toBe(true);
    expect(
      result.evaluation.criteria.some(
        (row) => row.id === "groups_conference_restart_ok" && row.state === "met",
      ),
    ).toBe(true);
    expect(
      result.evaluation.criteria.some(
        (row) => row.id === "quarantine_receive_pointer_ok" && row.state === "met",
      ),
    ).toBe(true);
    expect(
      result.evaluation.criteria.some(
        (row) => row.id === "groups_conference_leave_member_ok" && row.state === "met",
      ),
    ).toBe(true);
    expect(
      result.evaluation.criteria.some(
        (row) => row.id === "quarantine_receive_fetch_handoff_ok" && row.state === "met",
      ),
    ).toBe(true);
    expect(
      result.evaluation.criteria.some(
        (row) => row.id === "groups_conference_join_member_ok" && row.state === "met",
      ),
    ).toBe(true);
    expect(
      result.evaluation.criteria.some(
        (row) => row.id === "quarantine_receive_fetch_lab_ok" && row.state === "met",
      ),
    ).toBe(true);
    expect(
      result.evaluation.criteria.some(
        (row) => row.id === "groups_conference_leave_rejoin_ok" && row.state === "met",
      ),
    ).toBe(true);
    expect(
      result.evaluation.criteria.some(
        (row) => row.id === "quarantine_receive_fetch_export_lab_ok" && row.state === "met",
      ),
    ).toBe(true);
  });

  it("D1.2 Groups→SFU owed refuses lab ready", () => {
    const evaluation = evaluateOperatorColdRun(
      remasterOperatorColdRunInput({ groupsConferenceSfuOk: false }),
    );
    expect(evaluation.labReady).toBe(false);
    expect(evaluation.operatorColdRunPass).toBe(false);
  });

  it("D1.3 G4d/R5p owed refuses lab ready", () => {
    const evaluation = evaluateOperatorColdRun(
      remasterOperatorColdRunInput({
        filesFetchByHashOk: false,
        groupsMultipartyPeerVisibilityOk: false,
      }),
    );
    expect(evaluation.labReady).toBe(false);
    expect(evaluation.operatorColdRunPass).toBe(false);
  });

  it("D1.4 G4e owed refuses lab ready", () => {
    const evaluation = evaluateOperatorColdRun(
      remasterOperatorColdRunInput({ filesOfferByHashOk: false }),
    );
    expect(evaluation.labReady).toBe(false);
    expect(evaluation.operatorColdRunPass).toBe(false);
  });

  it("D1.5 R5q/G4f owed refuses lab ready", () => {
    const evaluation = evaluateOperatorColdRun(
      remasterOperatorColdRunInput({
        groupsConferenceRosterOk: false,
        quarantineExportConsentOk: false,
      }),
    );
    expect(evaluation.labReady).toBe(false);
    expect(evaluation.operatorColdRunPass).toBe(false);
  });

  it("D1.6 R5r/G4g owed refuses lab ready", () => {
    const evaluation = evaluateOperatorColdRun(
      remasterOperatorColdRunInput({
        groupsConferenceEndOk: false,
        quarantineSendPointerOk: false,
      }),
    );
    expect(evaluation.labReady).toBe(false);
    expect(evaluation.operatorColdRunPass).toBe(false);
  });

  it("D1.7 R5s/G4h owed refuses lab ready", () => {
    const evaluation = evaluateOperatorColdRun(
      remasterOperatorColdRunInput({
        groupsConferenceRestartOk: false,
        quarantineReceivePointerOk: false,
      }),
    );
    expect(evaluation.labReady).toBe(false);
    expect(evaluation.operatorColdRunPass).toBe(false);
  });

  it("D1.8 R5t/G4i owed refuses lab ready", () => {
    const evaluation = evaluateOperatorColdRun(
      remasterOperatorColdRunInput({
        groupsConferenceLeaveMemberOk: false,
        quarantineReceiveFetchHandoffOk: false,
      }),
    );
    expect(evaluation.labReady).toBe(false);
    expect(evaluation.operatorColdRunPass).toBe(false);
  });

  it("D1.9 R5u/G4j owed refuses lab ready", () => {
    const evaluation = evaluateOperatorColdRun(
      remasterOperatorColdRunInput({
        groupsConferenceJoinMemberOk: false,
        quarantineReceiveFetchLabOk: false,
      }),
    );
    expect(evaluation.labReady).toBe(false);
    expect(evaluation.operatorColdRunPass).toBe(false);
  });

  it("D1.10 R5v/G4k owed refuses lab ready", () => {
    const evaluation = evaluateOperatorColdRun(
      remasterOperatorColdRunInput({
        groupsConferenceLeaveRejoinOk: false,
        quarantineReceiveFetchExportLabOk: false,
      }),
    );
    expect(evaluation.labReady).toBe(false);
    expect(evaluation.operatorColdRunPass).toBe(false);
  });

  it("D1.11 R5w/G4l owed refuses lab ready", () => {
    const evaluation = evaluateOperatorColdRun(
      remasterOperatorColdRunInput({
        groupsConferenceFullRefuseOk: false,
        quarantineReceiveFetchPreviewLabOk: false,
      }),
    );
    expect(evaluation.labReady).toBe(false);
    expect(evaluation.operatorColdRunPass).toBe(false);
  });

  it("D1.12 R5x/G4m owed refuses lab ready", () => {
    const evaluation = evaluateOperatorColdRun(
      remasterOperatorColdRunInput({
        groupsConferenceEndedRefuseOk: false,
        quarantineReceiveFetchDiscardLabOk: false,
      }),
    );
    expect(evaluation.labReady).toBe(false);
    expect(evaluation.operatorColdRunPass).toBe(false);
  });

  it("D1.13 R5y/G4n owed refuses lab ready", () => {
    const evaluation = evaluateOperatorColdRun(
      remasterOperatorColdRunInput({
        groupsConferenceLastLeaveEndOk: false,
        quarantineReceiveFetchDiscardRefusePreviewLabOk: false,
      }),
    );
    expect(evaluation.labReady).toBe(false);
    expect(evaluation.operatorColdRunPass).toBe(false);
  });

  it("D1.14 R5z/G4o owed refuses lab ready", () => {
    const evaluation = evaluateOperatorColdRun(
      remasterOperatorColdRunInput({
        groupsConferenceRestartAfterLastLeaveOk: false,
        quarantineReceiveFetchDiscardRefuseExportLabOk: false,
      }),
    );
    expect(evaluation.labReady).toBe(false);
    expect(evaluation.operatorColdRunPass).toBe(false);
  });

  it("D1.15 R5aa/G4p owed refuses lab ready", () => {
    const evaluation = evaluateOperatorColdRun(
      remasterOperatorColdRunInput({
        groupsConferenceLeaveAfterRestartAfterLastLeaveOk: false,
        quarantineReceiveFetchDiscardRefuseFetchLabOk: false,
      }),
    );
    expect(evaluation.labReady).toBe(false);
    expect(evaluation.operatorColdRunPass).toBe(false);
  });

  it("D1.16 R5ab/G4q owed refuses lab ready", () => {
    const evaluation = evaluateOperatorColdRun(
      remasterOperatorColdRunInput({
        groupsConferenceJoinAfterLeaveAfterRestartAfterLastLeaveOk: false,
        quarantineReceiveFetchDiscardRefuseDiscardLabOk: false,
      }),
    );
    expect(evaluation.labReady).toBe(false);
    expect(evaluation.operatorColdRunPass).toBe(false);
  });

  it("D1.17 R5ac/G4r owed refuses lab ready", () => {
    const evaluation = evaluateOperatorColdRun(
      remasterOperatorColdRunInput({
        groupsConferenceLeaveRejoinAfterRestartAfterLastLeaveOk: false,
        quarantineReceiveFetchDiscardRefuseListLabOk: false,
      }),
    );
    expect(evaluation.labReady).toBe(false);
    expect(evaluation.operatorColdRunPass).toBe(false);
  });

  it("D1.18 R5ad/G4s owed refuses lab ready", () => {
    const evaluation = evaluateOperatorColdRun(
      remasterOperatorColdRunInput({
        groupsConferenceFullRefuseAfterRestartAfterLastLeaveOk: false,
        quarantineReceiveFetchDiscardRefusePreviewExportLabOk: false,
      }),
    );
    expect(evaluation.labReady).toBe(false);
    expect(evaluation.operatorColdRunPass).toBe(false);
  });

  it("D1.19 R5ae/G4t owed refuses lab ready", () => {
    const evaluation = evaluateOperatorColdRun(
      remasterOperatorColdRunInput({
        groupsConferenceEndedRefuseAfterRestartAfterLastLeaveOk: false,
        quarantineReceiveFetchDiscardRefusePreviewExportListLabOk: false,
      }),
    );
    expect(evaluation.labReady).toBe(false);
    expect(evaluation.operatorColdRunPass).toBe(false);
  });

  it("D1.20 R5af/G4u owed refuses lab ready", () => {
    const evaluation = evaluateOperatorColdRun(
      remasterOperatorColdRunInput({
        groupsConferenceLastLeaveEndAfterRestartAfterLastLeaveOk: false,
        quarantineReceiveFetchDiscardRefusePreviewExportListFetchLabOk: false,
      }),
    );
    expect(evaluation.labReady).toBe(false);
    expect(evaluation.operatorColdRunPass).toBe(false);
  });

  it("D1.21 R5ag/G4v owed refuses lab ready", () => {
    const evaluation = evaluateOperatorColdRun(
      remasterOperatorColdRunInput({
        groupsConferenceRestartAfterLastLeaveEndAfterRestartAfterLastLeaveOk: false,
        quarantineReceiveFetchDiscardRefusePreviewExportListFetchDiscardLabOk: false,
      }),
    );
    expect(evaluation.labReady).toBe(false);
    expect(evaluation.operatorColdRunPass).toBe(false);
  });

  it("D1.22 R5ah/G4w owed refuses lab ready", () => {
    const evaluation = evaluateOperatorColdRun(
      remasterOperatorColdRunInput({
        groupsConferenceLeaveAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveOk: false,
        quarantineReceiveFetchDiscardRefuseAllThenReReceiveLabOk: false,
      }),
    );
    expect(evaluation.labReady).toBe(false);
    expect(evaluation.operatorColdRunPass).toBe(false);
  });

  it("D1.23 R5ai/G4x owed refuses lab ready", () => {
    const evaluation = evaluateOperatorColdRun(
      remasterOperatorColdRunInput({
        groupsConferenceJoinAfterLeaveAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveOk: false,
        quarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardLabOk: false,
      }),
    );
    expect(evaluation.labReady).toBe(false);
    expect(evaluation.operatorColdRunPass).toBe(false);
  });

  it("D1.24 R5aj/G4y owed refuses lab ready", () => {
    const evaluation = evaluateOperatorColdRun(
      remasterOperatorColdRunInput({
        groupsConferenceLeaveRejoinAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveOk: false,
        quarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewLabOk: false,
      }),
    );
    expect(evaluation.labReady).toBe(false);
    expect(evaluation.operatorColdRunPass).toBe(false);
  });

  it("D1.25 R5ak/G4z owed refuses lab ready", () => {
    const evaluation = evaluateOperatorColdRun(
      remasterOperatorColdRunInput({
        groupsConferenceFullRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveOk: false,
        quarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportLabOk: false,
      }),
    );
    expect(evaluation.labReady).toBe(false);
    expect(evaluation.operatorColdRunPass).toBe(false);
  });

  it("D1.26 R5al/G4aa owed refuses lab ready", () => {
    const evaluation = evaluateOperatorColdRun(
      remasterOperatorColdRunInput({
        groupsConferenceEndedRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveOk: false,
        quarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListLabOk: false,
      }),
    );
    expect(evaluation.labReady).toBe(false);
    expect(evaluation.operatorColdRunPass).toBe(false);
  });

  it("D1.27 R5am/G4ab owed refuses lab ready", () => {
    const evaluation = evaluateOperatorColdRun(
      remasterOperatorColdRunInput({
        groupsConferenceLastLeaveEndAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveOk: false,
        quarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListFetchLabOk: false,
      }),
    );
    expect(evaluation.labReady).toBe(false);
    expect(evaluation.operatorColdRunPass).toBe(false);
  });
});

