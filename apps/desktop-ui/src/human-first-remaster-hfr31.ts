/**
 * HFR31 — Settings stage layout coordination (Home / Matrix / Network / Data).
 * ≠ MainShell dump · ≠ invent Pass · ≠ gaClaimable.
 */

export const HUMAN_FIRST_HFR31 = true as const;
export const HUMAN_FIRST_HFR31_PASS_INVENT = false as const;
export const HUMAN_FIRST_HFR31_MAIN_SHELL_DUMP = false as const;

export const HUMAN_FIRST_HFR31_NAMED_ASK = "human-first-remaster HFR31" as const;
export const HUMAN_FIRST_HFR31_PROOF_GATE = "verify:human-first-remaster-hfr31" as const;
export const HUMAN_FIRST_HFR31_OWNER = "apps/desktop-ui/src/settings/SettingsDoor.tsx" as const;
export const HUMAN_FIRST_HFR31_STAMP = "hfr31" as const;

export const HUMAN_FIRST_HFR31_SURFACES = [
  "settings-section--hfr31",
  "settings-stage-grid--home",
  "settings-stage-grid--network",
  "settings-stage-span",
] as const;
