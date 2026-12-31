/**
 * Settings hosts Private home + Continuity (rail doors retired).
 * ≠ invent Continuity Pass · ≠ Soft L3 invent · ≠ MainShell dump.
 */

export const SETTINGS_HOST_HOME_CONTINUITY = true as const;
export const SETTINGS_HOST_HOME_CONTINUITY_PASS_INVENT = false as const;
export const SETTINGS_HOST_HOME_CONTINUITY_MAIN_SHELL_DUMP = false as const;

export const SETTINGS_HOST_HOME_CONTINUITY_NAMED_ASK =
  "settings host home continuity" as const;
export const SETTINGS_HOST_HOME_CONTINUITY_PROOF_GATE =
  "verify:settings-host-home-continuity" as const;
export const SETTINGS_HOST_HOME_CONTINUITY_OWNER =
  "apps/desktop-ui/src/settings/SettingsDoor.tsx" as const;
export const SETTINGS_HOST_HOME_CONTINUITY_STAMP = "shhc1" as const;

export const SETTINGS_HOST_HOME_CONTINUITY_SURFACES = [
  "settings-section-continuity",
  "settings-section-private-home",
  "continuity-door--embedded",
  "data-settings-hosts",
] as const;
