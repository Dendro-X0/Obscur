/**
 * HFR27 — Settings layout centered like legacy Obscur stage.
 * ≠ MainShell dump · ≠ invent Pass · Soft L3 remount PAUSED.
 */

export const HUMAN_FIRST_HFR27 = true as const;
export const HUMAN_FIRST_HFR27_PASS_INVENT = false as const;
export const HUMAN_FIRST_HFR27_MAIN_SHELL_DUMP = false as const;

export const HUMAN_FIRST_HFR27_NAMED_ASK = "human-first-remaster HFR27" as const;
export const HUMAN_FIRST_HFR27_PROOF_GATE = "verify:human-first-remaster-hfr27" as const;
export const HUMAN_FIRST_HFR27_OWNER = "apps/desktop-ui/src/settings/SettingsDoor.tsx" as const;
export const HUMAN_FIRST_HFR27_STAMP = "hfr27" as const;

/** Centered Settings composition width (nav + stage). */
export const HUMAN_FIRST_HFR27_COMPOSITION_MAX_WIDTH = "72rem" as const;

export const HUMAN_FIRST_HFR27_SURFACES = [
  "settings-door-layout--hfr27",
  "settings-stage-panel",
  "settings-composition-center",
] as const;
