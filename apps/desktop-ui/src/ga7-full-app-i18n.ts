/**
 * GA7 — full-app i18n Pass stamp (GA7c).
 * Stranger doors/nav + Settings/Files residual wired · lab soak English retained.
 * ≠ invent gaClaimable · ≠ ask ENV · ≠ MainShell.
 */

export const GA7 = true as const;
export const GA7_PASS_INVENT = false as const;
/** GA7c named ask · stranger coverage met · lab soak panels may stay English. */
export const GA7_FULL_APP_I18N_CLAIMABLE = true as const;
export const GA7_SETTINGS_TEMPLATE_RETAINED = true as const;
export const GA7_MAIN_SHELL_DUMP = false as const;
export const GA7_GA_CLAIMABLE = false as const;
export const GA7_ENV_ASK = false as const;
export const GA7_DOORS_WIRE_LANDED = true as const;
export const GA7_RESIDUAL_WIRE_LANDED = true as const;
export const GA7_PASS_STAMP = "ga7c" as const;

export const GA7_NAMED_ASK = "GA7 full-app i18n" as const;
export const GA7_PROOF_GATE = "verify:ga7" as const;
export const GA7_OWNER = "apps/desktop-ui/src/i18n/remaster-i18n.ts" as const;
export const GA7_STAMP = "ga7" as const;

/** Lab-only English retained (not stranger Pass bar). */
export const GA7_LAB_ENGLISH_RETAINED = [
  "groups/GroupsDoor conference prove chrome",
  "sfu honesty long invent laundry",
  "relay-config-mode-help lab soak",
  "donor/ComposerDock (no copy)",
] as const;

export const GA7_DOORS_I18N_WIRED = [
  "settings/SettingsDoor",
  "storage/StorageDoor",
  "matrix/MatrixSessionDoor",
  "private-trust/PrivateTrustHome",
  "private-trust/chrome/EmptyThreadView",
  "auth/AuthDoor",
  "continuity/ContinuityDoor",
  "continuity/ContinuityEmptyState",
  "continuity/ContinuityProductHeader",
  "groups/GroupsEmptyState",
  "groups/GroupsProductHeader",
  "groups/GroupsCreateRoomDialog",
  "groups/GroupsScopeNav",
  "private-trust/PrivateHomeSessionDoor",
  "product/ProductDoors",
  "donor/ProductDoorsRail",
  "donor/ThreadHeaderBar",
  "voice/SfuHonestyPanel (chrome)",
] as const;

/** @deprecated use GA7_LAB_ENGLISH_RETAINED */
export const GA7_DOORS_STILL_ENGLISH = GA7_LAB_ENGLISH_RETAINED;

export const GA7_SURFACES = [
  "ga7-full-app-i18n",
  "remaster-i18n",
  "GA7_FULL_APP_I18N_CLAIMABLE",
] as const;
