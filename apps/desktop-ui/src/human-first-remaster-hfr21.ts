/**
 * HFR21 — dual-theme atmosphere tokens (P7).
 * ≠ Continuity Pass invent · ≠ Soft L3 invent · ≠ legacy shell dump · ≠ theme sync Pass.
 */

export const HUMAN_FIRST_HFR21 = true as const;
export const HUMAN_FIRST_HFR21_PASS_INVENT = false as const;
export const HUMAN_FIRST_HFR21_CONTINUITY_PASS_INVENT = false as const;
export const HUMAN_FIRST_HFR21_MAIN_SHELL_DUMP = false as const;

export const HUMAN_FIRST_HFR21_NAMED_ASK = "human-first-remaster HFR21" as const;
export const HUMAN_FIRST_HFR21_PROOF_GATE = "verify:human-first-remaster-hfr21" as const;
export const HUMAN_FIRST_HFR21_OWNER = "apps/desktop-ui/src/styles.css" as const;
export const HUMAN_FIRST_HFR21_STAMP = "hfr21" as const;

/** CSS custom properties that must exist on :root and .dark */
export const HUMAN_FIRST_HFR21_ATMOSPHERE_TOKENS = [
  "--atmosphere-spot",
  "--atmosphere-veil",
  "--atmosphere-wash",
  "--atmosphere-shell",
] as const;

export const HUMAN_FIRST_HFR21_LIGHT_THEME_COLOR = "#eef1f8" as const;
export const HUMAN_FIRST_HFR21_DARK_THEME_COLOR = "#0c1016" as const;
