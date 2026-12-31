/**
 * HFR20 — Continuity guided backup + devices face (P5).
 * ≠ Continuity Pass invent · ≠ Soft L3 invent · ≠ live multi-device sync · ≠ legacy shell dump.
 */

export const HUMAN_FIRST_HFR20 = true as const;
export const HUMAN_FIRST_HFR20_PASS_INVENT = false as const;
export const HUMAN_FIRST_HFR20_CONTINUITY_PASS_INVENT = false as const;
export const HUMAN_FIRST_HFR20_MAIN_SHELL_DUMP = false as const;

export const HUMAN_FIRST_HFR20_NAMED_ASK = "human-first-remaster HFR20" as const;
export const HUMAN_FIRST_HFR20_PROOF_GATE = "verify:human-first-remaster-hfr20" as const;
export const HUMAN_FIRST_HFR20_OWNER =
  "apps/desktop-ui/src/continuity/ContinuityBackupCard.tsx" as const;
export const HUMAN_FIRST_HFR20_STAMP = "hfr20" as const;

export const HUMAN_FIRST_HFR20_SCOPES = [
  { id: "backup", label: "Backup" },
  { id: "devices", label: "Devices" },
  { id: "pair", label: "Pair" },
  { id: "lab", label: "Lab" },
] as const;

export type ContinuityScopeId = (typeof HUMAN_FIRST_HFR20_SCOPES)[number]["id"];
