/**
 * GA9 — Groups membership depth (client).
 * GA9c Pass stamp · ≠ invent multiparty sync Pass · ≠ PWA dump · gaClaimable false.
 */

export const GA9 = true as const;
export const GA9_PASS_INVENT = false as const;
/** GA9c named ask · stranger invite/leave/roster depth met. */
export const GA9_MEMBERSHIP_CLAIMABLE = true as const;
export const GA9_MULTIPARTY_SYNC_PASS_INVENT = false as const;
export const GA9_MAIN_SHELL_DUMP = false as const;
export const GA9_PWA_GROUPS_DUMP = false as const;
export const GA9_GA_CLAIMABLE = false as const;
export const GA9_ENV_ASK = false as const;

export const GA9_NAMED_ASK = "GA9 Groups membership" as const;
export const GA9_PROOF_GATE = "verify:ga9" as const;
export const GA9_OWNER = "apps/desktop-ui/src/groups/GroupsDoor.tsx" as const;
export const GA9_STAMP = "ga9" as const;
export const GA9B_STAMP = "ga9b" as const;
export const GA9_PASS_STAMP = "ga9c" as const;
export const GA9C_STAMP = "ga9c" as const;

/** Thin faces retained under membership Pass. */
export const GA9_THIN_FACES_RETAINED = [
  "groups inviteMember form",
  "groups removeMember / leaveJoined",
  "groups roster list + filter + empty",
] as const;

/** GA9b product faces. */
export const GA9B_FACES_LANDED = [
  "groups/GroupsMembershipPanel",
  "leave confirm stranger polish",
  "conference lab soak demoted from membership Pass bar",
] as const;

/** GA9c stamp faces. */
export const GA9C_FACES_LANDED = [
  "GA9_MEMBERSHIP_CLAIMABLE stamp",
  "multiparty sync invent false retained",
] as const;

/** Depth owed cleared under GA9c stamp. */
export const GA9_DEPTH_OWED = [] as const;

export const GA9_SURFACES = [
  "ga9-groups-membership",
  "GroupsDoor",
  "GroupsMembershipPanel",
  "GA9_MEMBERSHIP_CLAIMABLE",
] as const;

export type Ga9MembershipReadiness = Readonly<{
  thinFacesPresent: boolean;
  strangerMembershipReady: boolean;
  classification: "Ready" | "Blocked";
  blockReason: "depth" | "operator" | "none";
  membershipClaimable: boolean;
  detail: string;
}>;

/**
 * Pure readiness · membershipClaimable mirrors stamp only when faces Ready.
 */
export const classifyGa9MembershipReadiness = (params: Readonly<{
  thinFacesPresent: boolean;
  strangerMembershipReady: boolean;
}>): Ga9MembershipReadiness => {
  if (params.thinFacesPresent && params.strangerMembershipReady) {
    return {
      thinFacesPresent: true,
      strangerMembershipReady: true,
      classification: "Ready",
      blockReason: "none",
      membershipClaimable: GA9_MEMBERSHIP_CLAIMABLE,
      detail:
        "Ready · GA9c membership Pass stamp · multiparty sync invent false · gaClaimable false",
    };
  }
  if (params.thinFacesPresent) {
    return {
      thinFacesPresent: true,
      strangerMembershipReady: false,
      classification: "Blocked",
      blockReason: "depth",
      membershipClaimable: false,
      detail:
        "Blocked (depth) · stranger membership polish owed · multiparty sync invent false",
    };
  }
  return {
    thinFacesPresent: false,
    strangerMembershipReady: params.strangerMembershipReady,
    classification: "Blocked",
    blockReason: "depth",
    membershipClaimable: false,
    detail: "Blocked (depth) · thin remaster membership faces incomplete · invent false",
  };
};
