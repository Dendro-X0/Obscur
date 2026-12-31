import { describe, expect, it } from "vitest";
import {
  evaluatePackagedDemoReadiness,
  remasterPackagedDemoReadinessInput,
} from "./packaged-demo-readiness";

describe("D1 packaged demo readiness", () => {
  it("remaster defaults are core-ops ready · claimable true after #2087", () => {
    const readiness = evaluatePackagedDemoReadiness(remasterPackagedDemoReadinessInput());
    expect(readiness.coreOpsReady).toBe(true);
    expect(readiness.packagedDemoClaimable).toBe(true);
    expect(readiness.owedCount).toBe(0);
    expect(readiness.honesty).toContain("Pass claimable");
    expect(readiness.verifyLadder).toContain("verify:d1");
  });

  it("lab soak override keeps claimable false", () => {
    const readiness = evaluatePackagedDemoReadiness(
      remasterPackagedDemoReadinessInput({ operatorReleaseExePass: false }),
    );
    expect(readiness.coreOpsReady).toBe(true);
    expect(readiness.packagedDemoClaimable).toBe(false);
    expect(readiness.honesty).toContain("Pass not claimed");
  });

  it("missing wire keeps claimable false · coreOpsReady false", () => {
    const readiness = evaluatePackagedDemoReadiness(
      remasterPackagedDemoReadinessInput({ fileTransferWireBound: false }),
    );
    expect(readiness.coreOpsReady).toBe(false);
    expect(readiness.packagedDemoClaimable).toBe(false);
    expect(readiness.owedCount).toBeGreaterThan(0);
  });

  it("invent Pass flag refuses readiness", () => {
    const readiness = evaluatePackagedDemoReadiness(
      remasterPackagedDemoReadinessInput({ sfuVideoClaimable: true }),
    );
    expect(readiness.coreOpsReady).toBe(false);
    expect(readiness.packagedDemoClaimable).toBe(false);
  });

  it("D1.2 Groups→SFU wire owed keeps ready false · claimable false", () => {
    const readiness = evaluatePackagedDemoReadiness(
      remasterPackagedDemoReadinessInput({ groupsConferenceSfuWire: false }),
    );
    expect(readiness.coreOpsReady).toBe(false);
    expect(readiness.packagedDemoClaimable).toBe(false);
    expect(readiness.verifyLadder).toContain("verify:r5o");
    expect(readiness.verifyLadder).toContain("verify:d1-2");
  });

  it("D1.3 G4d/R5p owed keeps ready false · ladder includes g4d r5p d1-3", () => {
    const readiness = evaluatePackagedDemoReadiness(
      remasterPackagedDemoReadinessInput({
        filesFetchByHash: false,
        groupsMultipartyPeerVisibility: false,
      }),
    );
    expect(readiness.coreOpsReady).toBe(false);
    expect(readiness.packagedDemoClaimable).toBe(false);
    expect(readiness.verifyLadder).toContain("verify:g4d");
    expect(readiness.verifyLadder).toContain("verify:r5p");
    expect(readiness.verifyLadder).toContain("verify:d1-3");
  });

  it("D1.4 G4e owed keeps ready false · ladder includes g4e d1-4", () => {
    const readiness = evaluatePackagedDemoReadiness(
      remasterPackagedDemoReadinessInput({ filesOfferByHash: false }),
    );
    expect(readiness.coreOpsReady).toBe(false);
    expect(readiness.packagedDemoClaimable).toBe(false);
    expect(readiness.verifyLadder).toContain("verify:g4e");
    expect(readiness.verifyLadder).toContain("verify:d1-4");
  });

  it("D1.5 R5q/G4f owed keeps ready false · ladder includes r5q g4f d1-5", () => {
    const readiness = evaluatePackagedDemoReadiness(
      remasterPackagedDemoReadinessInput({
        groupsConferenceRoster: false,
        quarantineExportConsent: false,
      }),
    );
    expect(readiness.coreOpsReady).toBe(false);
    expect(readiness.packagedDemoClaimable).toBe(false);
    expect(readiness.verifyLadder).toContain("verify:r5q");
    expect(readiness.verifyLadder).toContain("verify:g4f");
    expect(readiness.verifyLadder).toContain("verify:d1-5");
  });

  it("D1.6 R5r/G4g owed keeps ready false · ladder includes r5r g4g d1-6", () => {
    const readiness = evaluatePackagedDemoReadiness(
      remasterPackagedDemoReadinessInput({
        groupsConferenceEnd: false,
        quarantineSendPointer: false,
      }),
    );
    expect(readiness.coreOpsReady).toBe(false);
    expect(readiness.packagedDemoClaimable).toBe(false);
    expect(readiness.verifyLadder).toContain("verify:r5r");
    expect(readiness.verifyLadder).toContain("verify:g4g");
    expect(readiness.verifyLadder).toContain("verify:d1-6");
  });

  it("D1.7 R5s/G4h owed keeps ready false · ladder includes r5s g4h d1-7", () => {
    const readiness = evaluatePackagedDemoReadiness(
      remasterPackagedDemoReadinessInput({
        groupsConferenceRestart: false,
        quarantineReceivePointer: false,
      }),
    );
    expect(readiness.coreOpsReady).toBe(false);
    expect(readiness.packagedDemoClaimable).toBe(false);
    expect(readiness.verifyLadder).toContain("verify:r5s");
    expect(readiness.verifyLadder).toContain("verify:g4h");
    expect(readiness.verifyLadder).toContain("verify:d1-7");
  });

  it("D1.8 R5t/G4i owed keeps ready false · ladder includes r5t g4i d1-8", () => {
    const readiness = evaluatePackagedDemoReadiness(
      remasterPackagedDemoReadinessInput({
        groupsConferenceLeaveMember: false,
        quarantineReceiveFetchHandoff: false,
      }),
    );
    expect(readiness.coreOpsReady).toBe(false);
    expect(readiness.packagedDemoClaimable).toBe(false);
    expect(readiness.verifyLadder).toContain("verify:r5t");
    expect(readiness.verifyLadder).toContain("verify:g4i");
    expect(readiness.verifyLadder).toContain("verify:d1-8");
  });

  it("D1.9 R5u/G4j owed keeps ready false · ladder includes r5u g4j d1-9", () => {
    const readiness = evaluatePackagedDemoReadiness(
      remasterPackagedDemoReadinessInput({
        groupsConferenceJoinMember: false,
        quarantineReceiveFetchLab: false,
      }),
    );
    expect(readiness.coreOpsReady).toBe(false);
    expect(readiness.packagedDemoClaimable).toBe(false);
    expect(readiness.verifyLadder).toContain("verify:r5u");
    expect(readiness.verifyLadder).toContain("verify:g4j");
    expect(readiness.verifyLadder).toContain("verify:d1-9");
  });

  it("D1.10 R5v/G4k owed keeps ready false · ladder includes r5v g4k d1-10", () => {
    const readiness = evaluatePackagedDemoReadiness(
      remasterPackagedDemoReadinessInput({
        groupsConferenceLeaveRejoin: false,
        quarantineReceiveFetchExportLab: false,
      }),
    );
    expect(readiness.coreOpsReady).toBe(false);
    expect(readiness.packagedDemoClaimable).toBe(false);
    expect(readiness.verifyLadder).toContain("verify:r5v");
    expect(readiness.verifyLadder).toContain("verify:g4k");
    expect(readiness.verifyLadder).toContain("verify:d1-10");
  });

  it("D1.11 R5w/G4l owed keeps ready false · ladder includes r5w g4l d1-11", () => {
    const readiness = evaluatePackagedDemoReadiness(
      remasterPackagedDemoReadinessInput({
        groupsConferenceFullRefuse: false,
        quarantineReceiveFetchPreviewLab: false,
      }),
    );
    expect(readiness.coreOpsReady).toBe(false);
    expect(readiness.packagedDemoClaimable).toBe(false);
    expect(readiness.verifyLadder).toContain("verify:r5w");
    expect(readiness.verifyLadder).toContain("verify:g4l");
    expect(readiness.verifyLadder).toContain("verify:d1-11");
  });

  it("D1.12 R5x/G4m owed keeps ready false · ladder includes r5x g4m d1-12", () => {
    const readiness = evaluatePackagedDemoReadiness(
      remasterPackagedDemoReadinessInput({
        groupsConferenceEndedRefuse: false,
        quarantineReceiveFetchDiscardLab: false,
      }),
    );
    expect(readiness.coreOpsReady).toBe(false);
    expect(readiness.packagedDemoClaimable).toBe(false);
    expect(readiness.verifyLadder).toContain("verify:r5x");
    expect(readiness.verifyLadder).toContain("verify:g4m");
    expect(readiness.verifyLadder).toContain("verify:d1-12");
  });

  it("D1.13 R5y/G4n owed keeps ready false · ladder includes r5y g4n d1-13", () => {
    const readiness = evaluatePackagedDemoReadiness(
      remasterPackagedDemoReadinessInput({
        groupsConferenceLastLeaveEnd: false,
        quarantineReceiveFetchDiscardRefusePreviewLab: false,
      }),
    );
    expect(readiness.coreOpsReady).toBe(false);
    expect(readiness.packagedDemoClaimable).toBe(false);
    expect(readiness.verifyLadder).toContain("verify:r5y");
    expect(readiness.verifyLadder).toContain("verify:g4n");
    expect(readiness.verifyLadder).toContain("verify:d1-13");
  });

  it("D1.14 R5z/G4o owed keeps ready false · ladder includes r5z g4o d1-14", () => {
    const readiness = evaluatePackagedDemoReadiness(
      remasterPackagedDemoReadinessInput({
        groupsConferenceRestartAfterLastLeave: false,
        quarantineReceiveFetchDiscardRefuseExportLab: false,
      }),
    );
    expect(readiness.coreOpsReady).toBe(false);
    expect(readiness.packagedDemoClaimable).toBe(false);
    expect(readiness.verifyLadder).toContain("verify:r5z");
    expect(readiness.verifyLadder).toContain("verify:g4o");
    expect(readiness.verifyLadder).toContain("verify:d1-14");
  });

  it("D1.15 R5aa/G4p owed keeps ready false · ladder includes r5aa g4p d1-15", () => {
    const readiness = evaluatePackagedDemoReadiness(
      remasterPackagedDemoReadinessInput({
        groupsConferenceLeaveAfterRestartAfterLastLeave: false,
        quarantineReceiveFetchDiscardRefuseFetchLab: false,
      }),
    );
    expect(readiness.coreOpsReady).toBe(false);
    expect(readiness.packagedDemoClaimable).toBe(false);
    expect(readiness.verifyLadder).toContain("verify:r5aa");
    expect(readiness.verifyLadder).toContain("verify:g4p");
    expect(readiness.verifyLadder).toContain("verify:d1-15");
  });

  it("D1.16 R5ab/G4q owed keeps ready false · ladder includes r5ab g4q d1-16", () => {
    const readiness = evaluatePackagedDemoReadiness(
      remasterPackagedDemoReadinessInput({
        groupsConferenceJoinAfterLeaveAfterRestartAfterLastLeave: false,
        quarantineReceiveFetchDiscardRefuseDiscardLab: false,
      }),
    );
    expect(readiness.coreOpsReady).toBe(false);
    expect(readiness.packagedDemoClaimable).toBe(false);
    expect(readiness.verifyLadder).toContain("verify:r5ab");
    expect(readiness.verifyLadder).toContain("verify:g4q");
    expect(readiness.verifyLadder).toContain("verify:d1-16");
  });

  it("D1.17 R5ac/G4r owed keeps ready false · ladder includes r5ac g4r d1-17", () => {
    const readiness = evaluatePackagedDemoReadiness(
      remasterPackagedDemoReadinessInput({
        groupsConferenceLeaveRejoinAfterRestartAfterLastLeave: false,
        quarantineReceiveFetchDiscardRefuseListLab: false,
      }),
    );
    expect(readiness.coreOpsReady).toBe(false);
    expect(readiness.packagedDemoClaimable).toBe(false);
    expect(readiness.verifyLadder).toContain("verify:r5ac");
    expect(readiness.verifyLadder).toContain("verify:g4r");
    expect(readiness.verifyLadder).toContain("verify:d1-17");
  });

  it("D1.18 R5ad/G4s owed keeps ready false · ladder includes r5ad g4s d1-18", () => {
    const readiness = evaluatePackagedDemoReadiness(
      remasterPackagedDemoReadinessInput({
        groupsConferenceFullRefuseAfterRestartAfterLastLeave: false,
        quarantineReceiveFetchDiscardRefusePreviewExportLab: false,
      }),
    );
    expect(readiness.coreOpsReady).toBe(false);
    expect(readiness.packagedDemoClaimable).toBe(false);
    expect(readiness.verifyLadder).toContain("verify:r5ad");
    expect(readiness.verifyLadder).toContain("verify:g4s");
    expect(readiness.verifyLadder).toContain("verify:d1-18");
  });

  it("D1.19 R5ae/G4t owed keeps ready false · ladder includes r5ae g4t d1-19", () => {
    const readiness = evaluatePackagedDemoReadiness(
      remasterPackagedDemoReadinessInput({
        groupsConferenceEndedRefuseAfterRestartAfterLastLeave: false,
        quarantineReceiveFetchDiscardRefusePreviewExportListLab: false,
      }),
    );
    expect(readiness.coreOpsReady).toBe(false);
    expect(readiness.packagedDemoClaimable).toBe(false);
    expect(readiness.verifyLadder).toContain("verify:r5ae");
    expect(readiness.verifyLadder).toContain("verify:g4t");
    expect(readiness.verifyLadder).toContain("verify:d1-19");
  });

  it("D1.20 R5af/G4u owed keeps ready false · ladder includes r5af g4u d1-20", () => {
    const readiness = evaluatePackagedDemoReadiness(
      remasterPackagedDemoReadinessInput({
        groupsConferenceLastLeaveEndAfterRestartAfterLastLeave: false,
        quarantineReceiveFetchDiscardRefusePreviewExportListFetchLab: false,
      }),
    );
    expect(readiness.coreOpsReady).toBe(false);
    expect(readiness.packagedDemoClaimable).toBe(false);
    expect(readiness.verifyLadder).toContain("verify:r5af");
    expect(readiness.verifyLadder).toContain("verify:g4u");
    expect(readiness.verifyLadder).toContain("verify:d1-20");
  });

  it("D1.21 R5ag/G4v owed keeps ready false · ladder includes r5ag g4v d1-21", () => {
    const readiness = evaluatePackagedDemoReadiness(
      remasterPackagedDemoReadinessInput({
        groupsConferenceRestartAfterLastLeaveEndAfterRestartAfterLastLeave: false,
        quarantineReceiveFetchDiscardRefusePreviewExportListFetchDiscardLab: false,
      }),
    );
    expect(readiness.coreOpsReady).toBe(false);
    expect(readiness.packagedDemoClaimable).toBe(false);
    expect(readiness.verifyLadder).toContain("verify:r5ag");
    expect(readiness.verifyLadder).toContain("verify:g4v");
    expect(readiness.verifyLadder).toContain("verify:d1-21");
  });

  it("D1.22 R5ah/G4w owed keeps ready false · ladder includes r5ah g4w d1-22", () => {
    const readiness = evaluatePackagedDemoReadiness(
      remasterPackagedDemoReadinessInput({
        groupsConferenceLeaveAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave: false,
        quarantineReceiveFetchDiscardRefuseAllThenReReceiveLab: false,
      }),
    );
    expect(readiness.coreOpsReady).toBe(false);
    expect(readiness.packagedDemoClaimable).toBe(false);
    expect(readiness.verifyLadder).toContain("verify:r5ah");
    expect(readiness.verifyLadder).toContain("verify:g4w");
    expect(readiness.verifyLadder).toContain("verify:d1-22");
  });

  it("D1.23 R5ai/G4x owed keeps ready false · ladder includes r5ai g4x d1-23", () => {
    const readiness = evaluatePackagedDemoReadiness(
      remasterPackagedDemoReadinessInput({
        groupsConferenceJoinAfterLeaveAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave: false,
        quarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardLab: false,
      }),
    );
    expect(readiness.coreOpsReady).toBe(false);
    expect(readiness.packagedDemoClaimable).toBe(false);
    expect(readiness.verifyLadder).toContain("verify:r5ai");
    expect(readiness.verifyLadder).toContain("verify:g4x");
    expect(readiness.verifyLadder).toContain("verify:d1-23");
  });

  it("D1.24 R5aj/G4y owed keeps ready false · ladder includes r5aj g4y d1-24", () => {
    const readiness = evaluatePackagedDemoReadiness(
      remasterPackagedDemoReadinessInput({
        groupsConferenceLeaveRejoinAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave: false,
        quarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewLab: false,
      }),
    );
    expect(readiness.coreOpsReady).toBe(false);
    expect(readiness.packagedDemoClaimable).toBe(false);
    expect(readiness.verifyLadder).toContain("verify:r5aj");
    expect(readiness.verifyLadder).toContain("verify:g4y");
    expect(readiness.verifyLadder).toContain("verify:d1-24");
  });

  it("D1.25 R5ak/G4z owed keeps ready false · ladder includes r5ak g4z d1-25", () => {
    const readiness = evaluatePackagedDemoReadiness(
      remasterPackagedDemoReadinessInput({
        groupsConferenceFullRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave: false,
        quarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportLab: false,
      }),
    );
    expect(readiness.coreOpsReady).toBe(false);
    expect(readiness.packagedDemoClaimable).toBe(false);
    expect(readiness.verifyLadder).toContain("verify:r5ak");
    expect(readiness.verifyLadder).toContain("verify:g4z");
    expect(readiness.verifyLadder).toContain("verify:d1-25");
  });

  it("D1.26 R5al/G4aa owed keeps ready false · ladder includes r5al g4aa d1-26", () => {
    const readiness = evaluatePackagedDemoReadiness(
      remasterPackagedDemoReadinessInput({
        groupsConferenceEndedRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave: false,
        quarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListLab: false,
      }),
    );
    expect(readiness.coreOpsReady).toBe(false);
    expect(readiness.packagedDemoClaimable).toBe(false);
    expect(readiness.verifyLadder).toContain("verify:r5al");
    expect(readiness.verifyLadder).toContain("verify:g4aa");
    expect(readiness.verifyLadder).toContain("verify:d1-26");
  });

  it("D1.27 R5am/G4ab owed keeps ready false · ladder includes r5am g4ab d1-27", () => {
    const readiness = evaluatePackagedDemoReadiness(
      remasterPackagedDemoReadinessInput({
        groupsConferenceLastLeaveEndAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave: false,
        quarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListFetchLab: false,
      }),
    );
    expect(readiness.coreOpsReady).toBe(false);
    expect(readiness.packagedDemoClaimable).toBe(false);
    expect(readiness.verifyLadder).toContain("verify:r5am");
    expect(readiness.verifyLadder).toContain("verify:g4ab");
    expect(readiness.verifyLadder).toContain("verify:d1-27");
  });
});

