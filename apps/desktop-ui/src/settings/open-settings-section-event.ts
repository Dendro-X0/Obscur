/**
 * PD2 — deep-link remaster Settings to a section id.
 * ≠ Soft L3 invent · ≠ Tor Verified · ≠ Continuity invent.
 */

import {
  resolveSettingsSectionId,
  type SettingsSectionId,
} from "./settings-section-catalog";

export const REMASTER_OPEN_SETTINGS_SECTION_EVENT =
  "obscur:remaster-open-settings-section" as const;

export type RemasterOpenSettingsSectionDetail = Readonly<{
  section: SettingsSectionId;
}>;

/** Survives SettingsDoor remount when rail opens Settings after the event. */
let pendingSettingsSection: SettingsSectionId | null = null;

export const takePendingSettingsSection = (): SettingsSectionId | null => {
  const next = pendingSettingsSection;
  pendingSettingsSection = null;
  return next;
};

export const dispatchRemasterOpenSettingsSection = (
  section: string,
): void => {
  if (typeof window === "undefined") {
    return;
  }
  const resolved = resolveSettingsSectionId(section);
  pendingSettingsSection = resolved;
  window.dispatchEvent(
    new CustomEvent<RemasterOpenSettingsSectionDetail>(
      REMASTER_OPEN_SETTINGS_SECTION_EVENT,
      { detail: { section: resolved } },
    ),
  );
};
