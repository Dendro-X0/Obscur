/**
 * R42 — Soft L3 contact readiness (remaster CRM).
 * Soft L3 contact Pass already named · panel shows criteria + mesh contact L2.
 * Marketing still requires softL3ContactMarketingClaimable (separate).
 */

import {
  softL3ContactDualDeviceMeshL2Met,
  type SoftL3DualDeviceL2Artifact,
} from "./soft-l3-dual-device-l2";

export type SoftL3ContactCriterionId =
  | "crm_owner"
  | "invite_accept_trusted"
  | "leave_peer_demote"
  | "reconnect_pending_accept"
  | "contact_dual_device_l2";

export type SoftL3ContactCriterionState = "met" | "owed";

export type SoftL3ContactCriterion = Readonly<{
  id: SoftL3ContactCriterionId;
  label: string;
  state: SoftL3ContactCriterionState;
  detail: string;
}>;

export type SoftL3ContactReadiness = Readonly<{
  version: 1;
  contactClaimable: boolean;
  metCount: number;
  owedCount: number;
  criteria: ReadonlyArray<SoftL3ContactCriterion>;
  honesty: string;
}>;

export type SoftL3ContactReadinessInput = Readonly<{
  hasCrmOwner: boolean;
  hasInviteAcceptTrusted: boolean;
  hasLeavePeerDemote: boolean;
  hasReconnectPendingAccept: boolean;
  contactDualDeviceL2Pass: boolean;
}>;

export const evaluateSoftL3ContactReadiness = (
  input: SoftL3ContactReadinessInput,
): SoftL3ContactReadiness => {
  const criteria: SoftL3ContactCriterion[] = [
    {
      id: "crm_owner",
      label: "CRM owner TrustPorts only",
      state: input.hasCrmOwner ? "met" : "owed",
      detail: input.hasCrmOwner ? "relationship_edge · DM ≠ contact" : "CRM owner owed",
    },
    {
      id: "invite_accept_trusted",
      label: "Invite → accept → trusted",
      state: input.hasInviteAcceptTrusted ? "met" : "owed",
      detail: input.hasInviteAcceptTrusted ? "Mutual trusted path" : "Invite/accept owed",
    },
    {
      id: "leave_peer_demote",
      label: "Leave → peer demote",
      state: input.hasLeavePeerDemote ? "met" : "owed",
      detail: input.hasLeavePeerDemote ? "Lifecycle cancel demote" : "Peer demote owed",
    },
    {
      id: "reconnect_pending_accept",
      label: "Reconnect pending → accept",
      state: input.hasReconnectPendingAccept ? "met" : "owed",
      detail: input.hasReconnectPendingAccept ? "Pending resurfaces + accept" : "Reconnect cycle owed",
    },
    {
      id: "contact_dual_device_l2",
      label: "Soft L3 contact dual-device L2",
      state: input.contactDualDeviceL2Pass ? "met" : "owed",
      detail: input.contactDualDeviceL2Pass
        ? "Contact mesh L2 artifact recorded"
        : "Soft L3 contact dual-device soak owed",
    },
  ];
  const metCount = criteria.filter((row) => row.state === "met").length;
  const owedCount = criteria.filter((row) => row.state !== "met").length;
  const contactClaimable = owedCount === 0;
  return {
    version: 1,
    contactClaimable,
    metCount,
    owedCount,
    criteria,
    honesty: contactClaimable
      ? "Soft L3 contact claimable — confirm dual-device contact L2 before marketing"
      : "Soft L3 contact methods advancing · Soft L3 invent not claimed here",
  };
};

/** Remaster after Soft L3 contact Pass (mesh contact L2 from artifact). */
export const remasterSoftL3ContactReadinessInput = (
  overrides?: Partial<SoftL3ContactReadinessInput>,
): SoftL3ContactReadinessInput => ({
  hasCrmOwner: true,
  hasInviteAcceptTrusted: true,
  hasLeavePeerDemote: true,
  hasReconnectPendingAccept: true,
  contactDualDeviceL2Pass: false,
  ...overrides,
});

/**
 * Map Soft L3 mesh soak artifact into contact readiness input.
 * Local contact L2 alone does not flip contact_dual_device_l2.
 */
export const remasterSoftL3ContactReadinessInputFromMeshArtifact = (
  artifact: SoftL3DualDeviceL2Artifact | null | undefined,
  overrides?: Partial<SoftL3ContactReadinessInput>,
): SoftL3ContactReadinessInput => remasterSoftL3ContactReadinessInput({
  contactDualDeviceL2Pass: softL3ContactDualDeviceMeshL2Met(artifact),
  ...overrides,
});
