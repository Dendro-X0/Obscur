/**
 * HFR28 — Settings polish + remaster localization (en · cn · es · fr · de).
 * ≠ MainShell dump · ≠ invent Pass · Soft L3 remount PAUSED.
 */

export const HUMAN_FIRST_HFR28 = true as const;
export const HUMAN_FIRST_HFR28_PASS_INVENT = false as const;
export const HUMAN_FIRST_HFR28_MAIN_SHELL_DUMP = false as const;

export const HUMAN_FIRST_HFR28_NAMED_ASK = "human-first-remaster HFR28" as const;
export const HUMAN_FIRST_HFR28_PROOF_GATE = "verify:human-first-remaster-hfr28" as const;
export const HUMAN_FIRST_HFR28_OWNER = "apps/desktop-ui/src/i18n" as const;
export const HUMAN_FIRST_HFR28_STAMP = "hfr28" as const;

export const HUMAN_FIRST_HFR28_LOCALES = ["en", "cn", "es", "fr", "de"] as const;

export const HUMAN_FIRST_HFR28_SURFACES = [
  "remaster-i18n",
  "settings-language",
  "settings-door-layout--hfr28",
] as const;
