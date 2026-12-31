/**
 * CFW1 — Community Faces Wave 1 (home · manage · invite · leave).
 * Ports-backed · ≠ multiparty sync Pass · ≠ invent Soft L3 · ≠ MainShell dump.
 */

export const COMMUNITY_FACES_WAVE1 = true as const;
export const COMMUNITY_FACES_WAVE1_PASS_INVENT = false as const;
export const COMMUNITY_FACES_WAVE1_MULTIPARTY_SYNC_PASS = false as const;
export const COMMUNITY_FACES_WAVE1_LIVE_INVITE_WIRE = false as const;
export const COMMUNITY_FACES_WAVE1_SOFT_L3_INVENT = false as const;
export const COMMUNITY_FACES_WAVE1_MAIN_SHELL_DUMP = false as const;

export const COMMUNITY_FACES_WAVE1_NAMED_ASK = "community faces Wave 1" as const;
export const COMMUNITY_FACES_WAVE1_PROOF_GATE = "verify:community-faces-wave1" as const;
export const COMMUNITY_FACES_WAVE1_OWNER =
  "apps/desktop-ui/src/groups/CommunityHomePanel.tsx" as const;
export const COMMUNITY_FACES_WAVE1_STAMP = "cfw1" as const;

export const COMMUNITY_FACES_WAVE1_SURFACES = [
  "community-home--cfw1",
  "community-manage--cfw1",
  "community-invite-connections",
  "community-leave--cfw1",
] as const;

export type CommunityFaceId = "home" | "chat" | "leave";

export type CommunityManageSectionId =
  | "general"
  | "participants"
  | "governance"
  | "safety";

export const COMMUNITY_MANAGE_SECTIONS: ReadonlyArray<Readonly<{
  id: CommunityManageSectionId;
  label: string;
}>> = [
  { id: "general", label: "General" },
  { id: "participants", label: "Participants" },
  { id: "governance", label: "Governance" },
  { id: "safety", label: "Safety" },
] as const;

export type CommunityLeaveStepId = "relay" | "directory" | "local";

export type CommunityLeaveStepState = "pending" | "active" | "done" | "skipped";
