/**
 * HFR30 — Settings Identity UX polish.
 * ≠ MainShell dump · ≠ avatar upload · ≠ multi-profile Pass · ≠ gaClaimable.
 */

export const HUMAN_FIRST_HFR30 = true as const;
export const HUMAN_FIRST_HFR30_PASS_INVENT = false as const;
export const HUMAN_FIRST_HFR30_MAIN_SHELL_DUMP = false as const;

export const HUMAN_FIRST_HFR30_NAMED_ASK = "human-first-remaster HFR30" as const;
export const HUMAN_FIRST_HFR30_PROOF_GATE = "verify:human-first-remaster-hfr30" as const;
export const HUMAN_FIRST_HFR30_OWNER =
  "apps/desktop-ui/src/settings/SettingsIdentityCard.tsx" as const;
export const HUMAN_FIRST_HFR30_STAMP = "hfr30" as const;

export const HUMAN_FIRST_HFR30_SURFACES = [
  "settings-section--hfr30",
  "settings-identity-card--hfr30",
  "profiles-manage--hfr30",
] as const;
