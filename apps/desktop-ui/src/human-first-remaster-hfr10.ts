/**
 * HFR10 — remaster light/dark dual (human product reclaim order).
 * ≠ MainShell dump · ≠ theme sync Pass · ≠ Continuity / Soft L3 invent.
 */

export const HUMAN_FIRST_HFR10 = true as const;
export const HUMAN_FIRST_HFR10_PASS_INVENT = false as const;
export const HUMAN_FIRST_HFR10_MAIN_SHELL_DUMP = false as const;

export const HUMAN_FIRST_HFR10_NAMED_ASK = "human-first-remaster HFR10" as const;
export const HUMAN_FIRST_HFR10_PROOF_GATE = "verify:human-first-remaster-hfr10" as const;
export const HUMAN_FIRST_HFR10_OWNER =
  "apps/desktop-ui/src/shell/remaster-theme.ts" as const;

export const HUMAN_FIRST_HFR10_THEME_OPTIONS = [
  "light",
  "dark",
  "system",
] as const;

export type HumanFirstHfr10ThemePreference =
  (typeof HUMAN_FIRST_HFR10_THEME_OPTIONS)[number];
