/**
 * SDT1 — Settings dual-theme tokens (light + dark coherent contrast).
 * Spec: docs/frontend-spec-settings-dual-theme-sdt1.md
 * ≠ invent theme sync Pass · ≠ neon glow · ≠ MainShell dump
 */

export const SETTINGS_DUAL_THEME_SDT1_STAMP = "sdt1" as const;

export const SETTINGS_DUAL_THEME_SDT1_VISUAL = [
  "settings-door--scc1",
  "--settings-fill",
  ".dark .settings-door.settings-door--scc1",
] as const;

export const SETTINGS_DUAL_THEME_SDT1_PASS_INVENT = false as const;
