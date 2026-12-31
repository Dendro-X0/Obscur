/**
 * R6a — Continuity Pass v1 readiness (methods ≠ Pass).
 * Dual-device L2 / pairing path owed before marketing Continuity Pass.
 */

export type ContinuityPassCriterionId =
  | "methods_m1_file"
  | "methods_m2_home"
  | "methods_m4_transfer"
  | "methods_m5_linked"
  | "methods_m6_backfill"
  | "methods_peer_grants"
  | "honesty_copy"
  | "pairing_path"
  | "dual_device_l2";

export type ContinuityPassCriterionState = "met" | "partial" | "owed";

export type ContinuityPassCriterion = Readonly<{
  id: ContinuityPassCriterionId;
  label: string;
  state: ContinuityPassCriterionState;
  detail: string;
}>;

export type ContinuityPassReadiness = Readonly<{
  version: 1;
  /** Never true until dual-device L2 artifact exists. */
  passClaimable: boolean;
  metCount: number;
  owedCount: number;
  criteria: ReadonlyArray<ContinuityPassCriterion>;
  honesty: string;
}>;

export type ContinuityPassReadinessInput = Readonly<{
  /** Ports expose M1–M6 / grants method surfaces. */
  hasExportImport: boolean;
  hasHomePublishRestore: boolean;
  hasTransferOffer: boolean;
  hasLinkedDevices: boolean;
  hasHomeBackfill: boolean;
  hasPeerHistoryGrants: boolean;
  /** Ingredient 4 pairing ports present. */
  hasPairingPath: boolean;
  /** Dual-device L2 soak artifact recorded. */
  dualDeviceL2Pass: boolean;
}>;

export const evaluateContinuityPassReadiness = (
  input: ContinuityPassReadinessInput,
): ContinuityPassReadiness => {
  const criteria: ContinuityPassCriterion[] = [
    {
      id: "methods_m1_file",
      label: "M1 sealed file export/import",
      state: input.hasExportImport ? "met" : "owed",
      detail: input.hasExportImport ? "Ports present" : "Missing export/import",
    },
    {
      id: "methods_m2_home",
      label: "M2 private-home backup",
      state: input.hasHomePublishRestore ? "met" : "owed",
      detail: input.hasHomePublishRestore ? "Publish/restore present" : "Missing home methods",
    },
    {
      id: "methods_m4_transfer",
      label: "M4 device transfer offer",
      state: input.hasTransferOffer ? "met" : "owed",
      detail: input.hasTransferOffer ? "Offer/accept present" : "Missing transfer",
    },
    {
      id: "methods_m5_linked",
      label: "M5 linked-device registry",
      state: input.hasLinkedDevices ? "met" : "owed",
      detail: input.hasLinkedDevices ? "Registry present" : "Missing linked devices",
    },
    {
      id: "methods_m6_backfill",
      label: "M6 opaque home backfill",
      state: input.hasHomeBackfill ? "met" : "owed",
      detail: input.hasHomeBackfill ? "Backfill present" : "Missing backfill",
    },
    {
      id: "methods_peer_grants",
      label: "Peer history grants",
      state: input.hasPeerHistoryGrants ? "met" : "owed",
      detail: input.hasPeerHistoryGrants ? "Grants present" : "Missing grants",
    },
    {
      id: "honesty_copy",
      label: "Honesty: methods ≠ Pass",
      state: "met",
      detail: "Door must keep Pass non-claim copy",
    },
    {
      id: "pairing_path",
      label: "Online device pairing (Ingredient 4)",
      state: input.hasPairingPath ? "met" : "owed",
      detail: input.hasPairingPath ? "Pairing ports present" : "R6b owed",
    },
    {
      id: "dual_device_l2",
      label: "Dual-device restore L2 proof",
      state: input.dualDeviceL2Pass ? "met" : "owed",
      detail: input.dualDeviceL2Pass ? "L2 artifact recorded" : "Operator dual-device soak owed",
    },
  ];

  const metCount = criteria.filter((row) => row.state === "met").length;
  const owedCount = criteria.filter((row) => row.state !== "met").length;
  const passClaimable = owedCount === 0;

  return {
    version: 1,
    passClaimable,
    metCount,
    owedCount,
    criteria,
    honesty: passClaimable
      ? "Continuity Pass claimable — confirm dual-device L2 artifact before marketing"
      : "Continuity methods available · Continuity Pass not claimed",
  };
};

/** Default remaster ports after Cuts 7–15 (pairing + dual-device still owed). */
export const remasterContinuityPassReadinessInput = (
  overrides?: Partial<ContinuityPassReadinessInput>,
): ContinuityPassReadinessInput => ({
  hasExportImport: true,
  hasHomePublishRestore: true,
  hasTransferOffer: true,
  hasLinkedDevices: true,
  hasHomeBackfill: true,
  hasPeerHistoryGrants: true,
  hasPairingPath: false,
  dualDeviceL2Pass: false,
  ...overrides,
});
