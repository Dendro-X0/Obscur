/**
 * HFR32 — remaster title bar chrome polish.
 * ≠ MainShell dump · ≠ PWA TitleBarProfileSwitcher · ≠ multi-profile Pass.
 */

export const HUMAN_FIRST_HFR32 = true as const;
export const HUMAN_FIRST_HFR32_PASS_INVENT = false as const;
export const HUMAN_FIRST_HFR32_MAIN_SHELL_DUMP = false as const;

export const HUMAN_FIRST_HFR32_NAMED_ASK = "human-first-remaster HFR32" as const;
export const HUMAN_FIRST_HFR32_PROOF_GATE = "verify:human-first-remaster-hfr32" as const;
export const HUMAN_FIRST_HFR32_OWNER = "apps/desktop-ui/src/shell/TitleBar.tsx" as const;
export const HUMAN_FIRST_HFR32_STAMP = "hfr32" as const;

export const HUMAN_FIRST_HFR32_SURFACES = [
  "titlebar-root--hfr32",
  "titlebar-trailing",
  "titlebar-profile-chip--hfr32",
] as const;
