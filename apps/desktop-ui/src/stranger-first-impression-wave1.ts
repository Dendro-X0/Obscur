/**
 * Stranger First Impression Wave 1 — demote bot/lab soak from default product face.
 * ≠ invent Pass · ≠ invent aesthetic · ≠ MainShell dump.
 */

export const STRANGER_FIRST_IMPRESSION_WAVE1 = true as const;
export const STRANGER_FIRST_IMPRESSION_WAVE1_PASS_INVENT = false as const;
export const STRANGER_FIRST_IMPRESSION_WAVE1_INVENT_AESTHETIC = false as const;
export const STRANGER_FIRST_IMPRESSION_WAVE1_MAIN_SHELL_DUMP = false as const;
export const STRANGER_FIRST_IMPRESSION_WAVE1_BOT_LAB_LEAK = false as const;

export const STRANGER_FIRST_IMPRESSION_WAVE1_NAMED_ASK =
  "stranger first impression Wave 1" as const;
export const STRANGER_FIRST_IMPRESSION_WAVE1_PROOF_GATE =
  "verify:stranger-first-impression-wave1" as const;
export const STRANGER_FIRST_IMPRESSION_WAVE1_OWNER =
  "apps/desktop-ui/src/groups/GroupsDoor.tsx" as const;
export const STRANGER_FIRST_IMPRESSION_WAVE1_STAMP = "sfi1" as const;

export const STRANGER_FIRST_IMPRESSION_WAVE1_SURFACES = [
  "groups-door--sfi1",
  "stranger-lab-soak-demoted",
] as const;
