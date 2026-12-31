/**
 * Groups visual-donor Wave 1 — migrate PWA GroupCard list shells · ports stay remaster.
 * ≠ invent aesthetic · ≠ MainShell dump · ≠ @/app/features · ≠ Soft L3 invent.
 */

export const GROUPS_VISUAL_DONOR_WAVE1 = true as const;
export const GROUPS_VISUAL_DONOR_WAVE1_PASS_INVENT = false as const;
export const GROUPS_VISUAL_DONOR_WAVE1_MAIN_SHELL_DUMP = false as const;
export const GROUPS_VISUAL_DONOR_WAVE1_INVENT_AESTHETIC = false as const;
export const GROUPS_VISUAL_DONOR_WAVE1_MULTIPARTY_SYNC_PASS = false as const;
export const GROUPS_VISUAL_DONOR_WAVE1_SOFT_L3_INVENT = false as const;

export const GROUPS_VISUAL_DONOR_WAVE1_NAMED_ASK = "groups-visual-donor-wave1" as const;
export const GROUPS_VISUAL_DONOR_WAVE1_PROOF_GATE = "verify:groups-visual-donor-wave1" as const;
export const GROUPS_VISUAL_DONOR_WAVE1_OWNER =
  "apps/desktop-ui/src/donor/GroupRoomRowSurface.tsx" as const;
export const GROUPS_VISUAL_DONOR_WAVE1_STAMP = "gvd1" as const;

export const GROUPS_VISUAL_DONOR_WAVE1_SURFACES = [
  "GroupRoomRowSurface",
  "groups-door--gvd1",
  "groups-joined-list--gvd1",
] as const;
