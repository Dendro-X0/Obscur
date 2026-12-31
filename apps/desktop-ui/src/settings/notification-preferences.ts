/**
 * GA8b — remaster notification preference residue (local).
 * ≠ invent push delivery Pass · ≠ PWA notification hook dump.
 */

import {
  readViteSettingsResidue,
  writeViteSettingsResidue,
  type ViteSettingsResidue,
} from "./vite-settings-residue";

export type RemasterNotificationChannels = Readonly<{
  dmMessages: boolean;
  /** SAN1 — donor Notifications cue · local preference only. */
  mentions: boolean;
  systemAlerts: boolean;
}>;

export type RemasterNotificationPreferences = Readonly<{
  enabled: boolean;
  channels: RemasterNotificationChannels;
}>;

export const DEFAULT_REMASTER_NOTIFICATION_PREFERENCES: RemasterNotificationPreferences = Object.freeze({
  enabled: false,
  channels: Object.freeze({
    dmMessages: true,
    mentions: true,
    systemAlerts: true,
  }),
});

const isRecord = (value: unknown): value is Record<string, unknown> => (
  typeof value === "object" && value !== null && !Array.isArray(value)
);

export const parseRemasterNotificationPreferences = (
  value: unknown,
): RemasterNotificationPreferences => {
  if (!isRecord(value)) {
    return DEFAULT_REMASTER_NOTIFICATION_PREFERENCES;
  }
  const channelsRaw = isRecord(value.channels) ? value.channels : {};
  return {
    enabled: value.enabled === true,
    channels: {
      dmMessages: channelsRaw.dmMessages !== false,
      mentions: channelsRaw.mentions !== false,
      systemAlerts: channelsRaw.systemAlerts !== false,
    },
  };
};

export const readRemasterNotificationPreferences = (
  profileId: string,
): RemasterNotificationPreferences => {
  const residue = readViteSettingsResidue(profileId);
  return parseRemasterNotificationPreferences(residue.uiSettings.notifications);
};

export const writeRemasterNotificationPreferences = (
  profileId: string,
  prefs: RemasterNotificationPreferences,
): ViteSettingsResidue => {
  const current = readViteSettingsResidue(profileId);
  return writeViteSettingsResidue(profileId, {
    ...current,
    uiSettings: {
      ...current.uiSettings,
      notifications: {
        enabled: prefs.enabled === true,
        channels: {
          dmMessages: prefs.channels.dmMessages !== false,
          mentions: prefs.channels.mentions !== false,
          systemAlerts: prefs.channels.systemAlerts !== false,
        },
      },
    },
  });
};

export type RemasterNotificationPermission =
  | NotificationPermission
  | "unsupported";

export const readRemasterNotificationPermission = (): RemasterNotificationPermission => {
  if (typeof window === "undefined" || typeof Notification === "undefined") {
    return "unsupported";
  }
  try {
    return Notification.permission;
  } catch {
    return "unsupported";
  }
};
