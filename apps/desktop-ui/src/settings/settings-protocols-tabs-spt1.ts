/**
 * SPT1 — Settings Protocols tabs (Nostr · Matrix · Tor under one nav row).
 * Spec: docs/frontend-spec-settings-protocols-tabs-spt1.md
 * `network` deep-link → Nostr · ≠ MainShell dump · ≠ invent Tor Verified / Matrix promote / live mesh Pass
 */

export {
  SETTINGS_PROTOCOLS_TABS_SPT1_STAMP,
} from "./settings-section-catalog";

export const SETTINGS_PROTOCOLS_TABS_SPT1_VISUAL = [
  "settings-section-protocols",
  "settings-protocols-tabs",
  "settings-section--spt1",
] as const;

export const SETTINGS_PROTOCOLS_TABS_SPT1_PASS_INVENT = false as const;
