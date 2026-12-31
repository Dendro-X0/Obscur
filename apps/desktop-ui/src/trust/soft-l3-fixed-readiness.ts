/**
 * R9b / R19 — Soft L3 Fixed readiness (remaster).
 * Peer demote L1 ≠ Soft L3 Fixed · dual-device Soft L3 L2 from mesh soak artifact.
 * Marketing Soft L3 Fixed still requires softL3FixedMarketingClaimable (separate).
 */

import {
  softL3DualDeviceMeshL2Met,
  type SoftL3DualDeviceL2Artifact,
} from "./soft-l3-dual-device-l2";

export type SoftL3FixedCriterionId =
  | "crm_sticky"
  | "peer_demote_notify"
  | "pending_reconnect"
  | "dual_device_soft_l3_l2";

export type SoftL3FixedCriterionState = "met" | "owed";

export type SoftL3FixedCriterion = Readonly<{
  id: SoftL3FixedCriterionId;
  label: string;
  state: SoftL3FixedCriterionState;
  detail: string;
}>;

export type SoftL3FixedReadiness = Readonly<{
  version: 1;
  fixedClaimable: boolean;
  metCount: number;
  owedCount: number;
  criteria: ReadonlyArray<SoftL3FixedCriterion>;
  honesty: string;
}>;

export type SoftL3FixedReadinessInput = Readonly<{
  hasCrmSticky: boolean;
  hasPeerDemoteNotify: boolean;
  hasPendingReconnect: boolean;
  dualDeviceSoftL3L2Pass: boolean;
}>;

export const evaluateSoftL3FixedReadiness = (
  input: SoftL3FixedReadinessInput,
): SoftL3FixedReadiness => {
  const criteria: SoftL3FixedCriterion[] = [
    {
      id: "crm_sticky",
      label: "CRM sticky block/leave/invite (R4)",
      state: input.hasCrmSticky ? "met" : "owed",
      detail: input.hasCrmSticky ? "TrustPorts sticky" : "R4 owed",
    },
    {
      id: "peer_demote_notify",
      label: "Peer demote on leave/remove (R9a)",
      state: input.hasPeerDemoteNotify ? "met" : "owed",
      detail: input.hasPeerDemoteNotify ? "Lifecycle cancel notify" : "R9a owed",
    },
    {
      id: "pending_reconnect",
      label: "Reconnect invite → pending",
      state: input.hasPendingReconnect ? "met" : "owed",
      detail: input.hasPendingReconnect ? "Pending resurfaces" : "Pending path owed",
    },
    {
      id: "dual_device_soft_l3_l2",
      label: "Soft L3 dual-device L2 proof",
      state: input.dualDeviceSoftL3L2Pass ? "met" : "owed",
      detail: input.dualDeviceSoftL3L2Pass ? "L2 artifact recorded" : "Soft L3 dual-device soak owed",
    },
  ];
  const metCount = criteria.filter((row) => row.state === "met").length;
  const owedCount = criteria.filter((row) => row.state !== "met").length;
  const fixedClaimable = owedCount === 0;
  return {
    version: 1,
    fixedClaimable,
    metCount,
    owedCount,
    criteria,
    honesty: fixedClaimable
      ? "Soft L3 Fixed claimable — confirm dual-device Soft L3 L2 before marketing"
      : "Soft L3 methods advancing · Soft L3 Fixed not claimed",
  };
};

/** Remaster after R4 + R9a (dual-device Soft L3 L2 still owed until mesh Pass). */
export const remasterSoftL3FixedReadinessInput = (
  overrides?: Partial<SoftL3FixedReadinessInput>,
): SoftL3FixedReadinessInput => ({
  hasCrmSticky: true,
  hasPeerDemoteNotify: true,
  hasPendingReconnect: true,
  dualDeviceSoftL3L2Pass: false,
  ...overrides,
});

/**
 * R19 — map Soft L3 mesh soak artifact into readiness input.
 * Local peer-demote L2 alone does not flip dual_device_soft_l3_l2.
 */
export const remasterSoftL3FixedReadinessInputFromMeshArtifact = (
  artifact: SoftL3DualDeviceL2Artifact | null | undefined,
  overrides?: Partial<SoftL3FixedReadinessInput>,
): SoftL3FixedReadinessInput => remasterSoftL3FixedReadinessInput({
  dualDeviceSoftL3L2Pass: softL3DualDeviceMeshL2Met(artifact),
  ...overrides,
});
