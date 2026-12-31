/**
 * SC3 — Settings → Calls panel Wave 3 (product history chrome).
 * Path Landed ≠ invent SFU / Soft L3 / MainShell dump.
 */

export const SETTINGS_CALLS_PANEL_WAVE3 = true as const;
export const SETTINGS_CALLS_PANEL_WAVE3_PASS_INVENT = false as const;
export const SETTINGS_CALLS_PANEL_WAVE3_MAINSHELL_DUMP = false as const;
export const SETTINGS_CALLS_PANEL_WAVE3_SFU_VIDEO_CLAIMABLE = false as const;

export const SETTINGS_CALLS_PANEL_WAVE3_NAMED_ASK =
  "settings calls panel Wave 3" as const;
export const SETTINGS_CALLS_PANEL_WAVE3_PROOF_GATE =
  "verify:settings-calls-panel-wave3" as const;
export const SETTINGS_CALLS_PANEL_WAVE3_NEXT_CUT_ID = "NAMED-ASK" as const;
export const SETTINGS_CALLS_PANEL_WAVE3_OWNER =
  "apps/desktop-ui/src/settings/SettingsDoor.tsx" as const;
export const SETTINGS_CALLS_PANEL_WAVE3_STAMP = "sc3" as const;

export const SETTINGS_CALLS_PANEL_WAVE3_REFRESH_LABEL = "Refresh" as const;
export const SETTINGS_CALLS_PANEL_WAVE3_FACETS_RESET = "Clear filters" as const;
export const SETTINGS_CALLS_PANEL_WAVE3_FILTER_EMPTY =
  "No calls match this filter." as const;

export const settingsCallsShowingCopy = (
  shown: number,
  total: number,
  filtered: boolean,
): string => (
  filtered
    ? `Showing ${shown} of ${total} calls`
    : `Showing ${shown} calls`
);
