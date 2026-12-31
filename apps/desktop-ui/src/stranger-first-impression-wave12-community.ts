/**
 * SFI12 — stranger Community residual · Soft L3 / multiparty / registry / leave invent laundry demoted on demoFace.
 * Parent: SFI11 Groups · ≠ invent Soft L3 · ≠ invent multiparty leave Pass · ≠ invent gaClaimable.
 */

export const STRANGER_FIRST_IMPRESSION_WAVE12_COMMUNITY = true as const;
export const STRANGER_FIRST_IMPRESSION_WAVE12_PASS_INVENT = false as const;
export const STRANGER_FIRST_IMPRESSION_WAVE12_SOFT_L3_INVENT = false as const;
export const STRANGER_FIRST_IMPRESSION_WAVE12_BOT_LAB_LEAK = false as const;
export const STRANGER_FIRST_IMPRESSION_WAVE12_GA10_STAMP_INVENT = false as const;
export const STRANGER_FIRST_IMPRESSION_WAVE12_CONTINUITY_PASS_INVENT = false as const;
export const STRANGER_FIRST_IMPRESSION_WAVE12_MULTIPARTY_LEAVE_PASS_INVENT = false as const;
export const STRANGER_FIRST_IMPRESSION_WAVE12_REGISTRY_PASS_INVENT = false as const;
export const STRANGER_FIRST_IMPRESSION_WAVE12_MAIN_SHELL_DUMP = false as const;
export const STRANGER_FIRST_IMPRESSION_WAVE12_GA_CLAIMABLE_INVENT = false as const;

export const STRANGER_FIRST_IMPRESSION_WAVE12_NAMED_ASK =
  "stranger first impression Wave 12 Community" as const;
export const STRANGER_FIRST_IMPRESSION_WAVE12_PROOF_GATE =
  "verify:stranger-first-impression-wave12" as const;
export const STRANGER_FIRST_IMPRESSION_WAVE12_OWNER =
  "apps/desktop-ui/src/groups/CommunityHomePanel.tsx" as const;
export const STRANGER_FIRST_IMPRESSION_WAVE12_STAMP = "sfi12" as const;

export const STRANGER_FIRST_IMPRESSION_WAVE12_SURFACES = [
  "community-home--sfi12",
  "community-leave--sfi12",
  "community-invite-panel--sfi12",
] as const;

export const STRANGER_FIRST_IMPRESSION_WAVE12_PARENTS = [
  "stranger-first-impression-wave11-groups",
  "session-checkpoint-2026-12-13-stranger-first-impression-wave11-groups",
] as const;

/** Product registry copy · no directory Pass invent. */
export const STRANGER_FIRST_IMPRESSION_WAVE12_REGISTRY_PRODUCT =
  "Visibility is open on this device. This room is not listed in a public community directory." as const;

/** Lab registry invent laundry (kept when demoFace off). */
export const STRANGER_FIRST_IMPRESSION_WAVE12_REGISTRY_LAB =
  "Visibility is open on this device face. Public community directory Pass not claimed — this room does not invent a decentralized registry listing." as const;

export const STRANGER_FIRST_IMPRESSION_WAVE12_RELAY_STATUS_PRODUCT = (
  relayHost: string,
): string => `Status: Local scope on ${relayHost}`;

export const STRANGER_FIRST_IMPRESSION_WAVE12_RELAY_STATUS_LAB = (
  relayHost: string,
): string => `Status: Local scope on ${relayHost} · live relay health Pass not claimed`;

export const STRANGER_FIRST_IMPRESSION_WAVE12_LEAVE_CONFIRM_PRODUCT =
  "Coordination confirms leave for workspace communities; relay proof is best-effort." as const;

export const STRANGER_FIRST_IMPRESSION_WAVE12_LEAVE_CONFIRM_LAB =
  "Coordination confirms leave for workspace communities; relay proof is best-effort. Multiparty leave Pass not claimed." as const;

export const STRANGER_FIRST_IMPRESSION_WAVE12_LEAVE_RELAY_STEP_PRODUCT =
  "Publish leave to community relays when reachable · best-effort." as const;

export const STRANGER_FIRST_IMPRESSION_WAVE12_LEAVE_RELAY_STEP_LAB =
  "Publish leave to community relays when reachable · best-effort · Pass not claimed." as const;

export const STRANGER_FIRST_IMPRESSION_WAVE12_INVITE_EMPTY_PRODUCT =
  "No trusted connections match." as const;

export const STRANGER_FIRST_IMPRESSION_WAVE12_INVITE_EMPTY_LAB =
  "No trusted connections match. Soft L3 invent not claimed." as const;

export const STRANGER_FIRST_IMPRESSION_WAVE12_INVITE_LEDE_PRODUCT = (
  groupName: string,
): string =>
  `Invite trusted contacts into ${groupName}. Adds to this device’s roster.`;

export const STRANGER_FIRST_IMPRESSION_WAVE12_INVITE_LEDE_LAB = (
  groupName: string,
): string =>
  `Invite trusted contacts into ${groupName}. Adds to this device’s roster — live invite wire not claimed.`;

/** Extra invent laundry segments for Community status lines (compose after Groups demote). */
const COMMUNITY_INVENT_LAUNDRY_SEGMENTS: ReadonlyArray<RegExp> = [
  /\s*·\s*multiparty leave Pass not claimed/gi,
  /\s*·\s*push delivery Pass not claimed/gi,
  /\s*·\s*Soft L3 invent not claimed/gi,
  /\s*·\s*live invite wire not claimed/gi,
  /\s*·\s*live relay health Pass not claimed/gi,
];

/**
 * SFI12 — demote Community invent laundry from status lines on stranger face.
 */
export const demoteCommunityInventLaundry = (
  line: string,
  strangerFace: boolean,
): string => {
  if (!strangerFace) {
    return line;
  }
  let out = line;
  for (const re of COMMUNITY_INVENT_LAUNDRY_SEGMENTS) {
    out = out.replace(re, "");
  }
  return out.replace(/\s{2,}/g, " ").replace(/\s*·\s*$/g, "").trim();
};
