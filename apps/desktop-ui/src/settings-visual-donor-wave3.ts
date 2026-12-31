/**
 * SVD3 — Settings visual-donor Wave 3 (pre-V2 shell cue · stranger-minimal IA).
 * ≠ invent aesthetic from scratch · ≠ MainShell dump · ≠ Soft L3 invent.
 */

export const SETTINGS_VISUAL_DONOR_WAVE3 = true as const;
export const SETTINGS_VISUAL_DONOR_WAVE3_PASS_INVENT = false as const;
export const SETTINGS_VISUAL_DONOR_WAVE3_MAIN_SHELL_DUMP = false as const;
export const SETTINGS_VISUAL_DONOR_WAVE3_INVENT_AESTHETIC = false as const;

export const SETTINGS_VISUAL_DONOR_WAVE3_NAMED_ASK =
  "settings visual-donor Wave 3" as const;
export const SETTINGS_VISUAL_DONOR_WAVE3_PROOF_GATE =
  "verify:settings-visual-donor-wave3" as const;
export const SETTINGS_VISUAL_DONOR_WAVE3_OWNER =
  "apps/desktop-ui/src/settings/SettingsSectionNav.tsx" as const;
export const SETTINGS_VISUAL_DONOR_WAVE3_STAMP = "svd3" as const;

export const SETTINGS_VISUAL_DONOR_WAVE3_SURFACES = [
  "settings-door--svd3",
  "settings-section-nav-item-active",
  "settings-section-nav-wrap",
] as const;

/** Advanced disclosure retired — full catalog always visible. */
export const SETTINGS_ADVANCED_DISCLOSURE = false as const;

/**
 * Historical stranger-primary ids (Matrix + Tor stay in catalog for tip honesty).
 * No longer used to hide nav rows.
 */
/** Catalog order (Account → Transport → Device). SPT1: Protocols replaces Matrix/Tor/Network nav rows. */
export const SETTINGS_STRANGER_PRIMARY_SECTION_IDS = [
  "identity",
  "privacy",
  "protocols",
  "data",
  "support",
] as const;

/** Historical Advanced bucket (now always visible with the rest of the catalog). */
export const SETTINGS_STRANGER_ADVANCED_SECTION_IDS = [
  "private-home",
  "calls",
  "search",
] as const;
