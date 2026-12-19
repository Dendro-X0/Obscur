/**
 * SCC1 — Settings contrast clarity (readable edges / muted / nav on pale stage).
 * Spec: docs/frontend-spec-settings-contrast-scc1.md
 * ≠ invent Pass · ≠ neon glow · ≠ MainShell dump
 */

export const SETTINGS_CONTRAST_SCC1_STAMP = "scc1" as const;

export const SETTINGS_CONTRAST_SCC1_VISUAL = [
  "settings-door--scc1",
  "settings-door-layout--scc1",
  "--settings-edge",
] as const;

export const SETTINGS_CONTRAST_SCC1_PASS_INVENT = false as const;
