/**
 * R93 / PD2 / A3 / SVD3 — local Settings section tab filter polish (+ group label match).
 * Full catalog always visible (Advanced disclosure retired · maintainer ask).
 * ≠ Soft L3 invent · ≠ Continuity invent · ≠ Tor Verified Pass invent.
 */

import {
  findSettingsSectionGroup,
  SETTINGS_TRANSPORT_TABS,
  type SettingsSectionDef,
  type SettingsSectionId,
} from "./settings-section-catalog";

/**
 * Legacy alias — Wave 3 no longer hides sections on demo face.
 * Kept empty so older contracts still resolve.
 */
export const DEMO_FACE_HIDDEN_SETTINGS_SECTION_IDS: ReadonlyArray<SettingsSectionId> = [];

/**
 * Face filter — always returns the full catalog.
 * `demoFace` / `showAdvanced` kept for call-site stability · both ignored.
 */
export const settingsSectionsForFace = (
  sections: ReadonlyArray<SettingsSectionDef>,
  _opts: Readonly<{ demoFace?: boolean; showAdvanced?: boolean }> = {},
): ReadonlyArray<SettingsSectionDef> => sections;

export const filterSettingsSections = (
  sections: ReadonlyArray<SettingsSectionDef>,
  query: string,
  opts?: Readonly<{
    /** HFR28 — optional localized group label for filter match. */
    groupLabel?: (groupId: SettingsSectionDef["group"]) => string;
  }>,
): ReadonlyArray<SettingsSectionDef> => {
  const needle = query.trim().toLowerCase();
  if (!needle) {
    return sections;
  }
  return sections.filter((section) => {
    if (
      section.id.toLowerCase().includes(needle)
      || section.label.toLowerCase().includes(needle)
    ) {
      return true;
    }
    // SPT1 — Protocols row matches Matrix / Tor / Network / relay queries.
    if (section.id === "protocols") {
      const transportHit = SETTINGS_TRANSPORT_TABS.some((tab) => (
        tab.id.includes(needle) || tab.label.toLowerCase().includes(needle)
      ));
      if (transportHit || needle.includes("relay")) {
        return true;
      }
    }
    const group = findSettingsSectionGroup(section.group);
    const localizedGroup = opts?.groupLabel?.(section.group) ?? "";
    return Boolean(
      group?.label.toLowerCase().includes(needle)
      || group?.id.toLowerCase().includes(needle)
      || localizedGroup.toLowerCase().includes(needle),
    );
  });
};
