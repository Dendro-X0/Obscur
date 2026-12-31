/**
 * U2 / PD2 / SPT1 — remaster Settings section catalog (presentational + IA groups).
 * Donor cue: PWA settings-nav groups — no lucide · no i18n keys · no PWA feature imports.
 * SPT1 — Transport nav = Protocols & Network · Nostr/Matrix/Tor are in-panel tabs.
 * `network` remains a deep-link alias → Nostr (relays) so both Nostr + Matrix stay available.
 */

export type SettingsTransportTabId = "nostr" | "matrix" | "tor";

/** Legacy deep-link id — resolves to the Nostr (relays) tab. */
export type SettingsTransportDeepLinkId = SettingsTransportTabId | "network";

export type SettingsSectionId =
  | "identity"
  | "appearance"
  | "notifications"
  | "privacy"
  | "security"
  | "private-home"
  | "protocols"
  | SettingsTransportDeepLinkId
  | "calls"
  | "search"
  | "data"
  | "continuity"
  | "support";

export type SettingsSectionGroupId = "account" | "transport" | "device";

export type SettingsSectionDef = Readonly<{
  id: SettingsSectionId;
  label: string;
  group: SettingsSectionGroupId;
}>;

export type SettingsSectionGroupDef = Readonly<{
  id: SettingsSectionGroupId;
  label: string;
}>;

export const SETTINGS_SECTION_GROUPS: ReadonlyArray<SettingsSectionGroupDef> = [
  { id: "account", label: "Account" },
  { id: "transport", label: "Transport" },
  { id: "device", label: "Device" },
];

/** In-panel Protocols tabs (also accepted as deep-link section ids). */
export const SETTINGS_TRANSPORT_TABS: ReadonlyArray<Readonly<{
  id: SettingsTransportTabId;
  label: string;
}>> = [
  { id: "nostr", label: "Obscur-Nostr" },
  { id: "matrix", label: "Matrix" },
  { id: "tor", label: "Tor" },
];

export const SETTINGS_TRANSPORT_TAB_IDS: ReadonlyArray<SettingsTransportTabId> = (
  SETTINGS_TRANSPORT_TABS.map((tab) => tab.id)
);

/** Sidebar catalog — Transport shows Protocols only (SPT1). */
export const SETTINGS_SECTIONS: ReadonlyArray<SettingsSectionDef> = [
  { id: "identity", label: "Identity", group: "account" },
  { id: "appearance", label: "Appearance", group: "account" },
  { id: "notifications", label: "Notifications", group: "account" },
  { id: "privacy", label: "Privacy", group: "account" },
  { id: "security", label: "Security", group: "account" },
  { id: "private-home", label: "Private home", group: "account" },
  { id: "protocols", label: "Protocols & Network", group: "transport" },
  { id: "calls", label: "Calls", group: "device" },
  { id: "search", label: "Search", group: "device" },
  { id: "data", label: "Data", group: "device" },
  { id: "continuity", label: "Continuity", group: "device" },
  { id: "support", label: "Support", group: "device" },
];

export function isSettingsTransportTabId(value: string): value is SettingsTransportTabId {
  return (SETTINGS_TRANSPORT_TAB_IDS as ReadonlyArray<string>).includes(value);
}

export function isSettingsTransportDeepLinkId(
  value: string,
): value is SettingsTransportDeepLinkId {
  return isSettingsTransportTabId(value) || value === "network";
}

export function isSettingsSectionId(value: string): value is SettingsSectionId {
  return SETTINGS_SECTIONS.some((section) => section.id === value)
    || isSettingsTransportDeepLinkId(value);
}

export function findSettingsSection(id: string): SettingsSectionDef | null {
  return SETTINGS_SECTIONS.find((section) => section.id === id) ?? null;
}

export function findSettingsSectionGroup(
  id: SettingsSectionGroupId,
): SettingsSectionGroupDef | null {
  return SETTINGS_SECTION_GROUPS.find((group) => group.id === id) ?? null;
}

/** Group visible sections in catalog order (Account → Transport → Device). */
export const groupSettingsSections = (
  sections: ReadonlyArray<SettingsSectionDef>,
): ReadonlyArray<Readonly<{
  group: SettingsSectionGroupDef;
  sections: ReadonlyArray<SettingsSectionDef>;
}>> => {
  return SETTINGS_SECTION_GROUPS
    .map((group) => ({
      group,
      sections: sections.filter((section) => section.group === group.id),
    }))
    .filter((entry) => entry.sections.length > 0);
};

/** Nav highlight id — transport tabs (+ network alias) map onto Protocols. */
export function settingsNavSectionId(sectionId: SettingsSectionId): SettingsSectionId {
  if (isSettingsTransportDeepLinkId(sectionId)) {
    return "protocols";
  }
  return sectionId;
}

/** Default / deep-link transport tab · Nostr production first · network → nostr. */
export function resolveSettingsTransportTabId(
  value: string | null | undefined,
): SettingsTransportTabId {
  if (value === "network") {
    return "nostr";
  }
  if (value && isSettingsTransportTabId(value)) {
    return value;
  }
  return "nostr";
}

/** Default section when unknown / empty. Deep-link aliases: nostr/matrix/tor + network. */
export function resolveSettingsSectionId(
  value: string | null | undefined,
): SettingsSectionId {
  if (value && isSettingsSectionId(value)) {
    return value;
  }
  return "identity";
}

export const SETTINGS_PROTOCOLS_TABS_SPT1_STAMP = "spt1" as const;
