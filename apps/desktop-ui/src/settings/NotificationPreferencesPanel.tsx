/**
 * GA8b / SAN1 — remaster notification preference face.
 * Donor Notifications cues · local residue only · ≠ invent push delivery Pass.
 */

import { useState } from "react";
import { Button } from "@dweb/ui-kit/button";
import { useRemasterI18n } from "../i18n";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import { SettingsActionDock } from "./SettingsActionDock";
import { SettingsPreferenceToggle } from "./SettingsPreferenceToggle";
import { SETTINGS_ACCOUNT_MIGRATE_SAN1_STAMP } from "./settings-account-migrate-san1";
import {
  readRemasterNotificationPermission,
  readRemasterNotificationPreferences,
  writeRemasterNotificationPreferences,
  type RemasterNotificationPreferences,
} from "./notification-preferences";

export type NotificationPreferencesPanelProps = Readonly<{
  profileId: string;
  /** When hosted under Settings Notifications section header. */
  embedded?: boolean;
}>;

export function NotificationPreferencesPanel(props: NotificationPreferencesPanelProps) {
  const { t } = useRemasterI18n();
  const [prefs, setPrefs] = useState<RemasterNotificationPreferences>(() => (
    readRemasterNotificationPreferences(props.profileId)
  ));
  const [permission] = useState(() => readRemasterNotificationPermission());
  const [status, setStatus] = useState<string | null>(null);

  const persist = (next: RemasterNotificationPreferences): void => {
    writeRemasterNotificationPreferences(props.profileId, next);
    setPrefs(next);
    setStatus(t("settings.notifications.saved"));
  };

  return (
    <aside
      className={`notification-preferences-panel notification-preferences-panel--${PRE_BETA8_VISUAL_PORT_STAMP} notification-preferences-panel--${SETTINGS_ACCOUNT_MIGRATE_SAN1_STAMP} settings-section-card`}
      data-testid="settings-notification-preferences"
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-san1={SETTINGS_ACCOUNT_MIGRATE_SAN1_STAMP}
      data-obscur-visual={`ga8b ${SETTINGS_ACCOUNT_MIGRATE_SAN1_STAMP} ${PRE_BETA8_VISUAL_PORT_STAMP}`}
    >
      {props.embedded === true ? null : (
        <>
          <h3 className="settings-section-card-title" data-testid="settings-notifications-title">
            {t("settings.notifications.title")}
          </h3>
          <p className="muted" data-testid="settings-notifications-lede">
            {t("settings.notifications.lede")}
          </p>
        </>
      )}
      <p
        className="muted"
        data-testid="settings-notifications-honesty"
        data-lab-soak-panel="true"
      >
        {t("settings.notifications.honestyLab")}
      </p>
      <div
        className="settings-notifications-permission-strip"
        data-testid="settings-notifications-permission-strip"
      >
        <p data-testid="settings-notifications-permission">
          {t("settings.notifications.permission")}: {permission}
        </p>
        <p className="muted" data-testid="settings-notifications-permission-help">
          {permission === "granted"
            ? "Permission granted. Local alerts can fire when enabled."
            : permission === "denied"
              ? "Permission denied in this browser/WebView."
              : permission === "unsupported"
                ? "Notifications API unavailable on this runtime."
                : "Permission not granted yet on this device."}
        </p>
      </div>
      <div
        data-testid="settings-notifications-enabled-label"
        className="settings-preference-row"
      >
        <span className="settings-preference-copy">
          <span className="settings-preference-title">
            {t("settings.notifications.enabled")}
          </span>
          <span className="muted settings-preference-help">
            {t("settings.notifications.enabled.help")}
          </span>
        </span>
        <SettingsPreferenceToggle
          testId="settings-notifications-enabled"
          ariaLabel={t("settings.notifications.enabled")}
          checked={prefs.enabled}
          onCheckedChange={(checked) => {
            persist({
              ...prefs,
              enabled: checked,
            });
          }}
        />
      </div>
      <div
        data-testid="settings-notifications-dm-label"
        className="settings-preference-row"
      >
        <span className="settings-preference-copy">
          <span className="settings-preference-title">
            {t("settings.notifications.dmMessages")}
          </span>
          <span className="muted settings-preference-help">
            {t("settings.notifications.dmMessages.help")}
          </span>
        </span>
        <SettingsPreferenceToggle
          testId="settings-notifications-dm"
          ariaLabel={t("settings.notifications.dmMessages")}
          checked={prefs.channels.dmMessages}
          disabled={!prefs.enabled}
          onCheckedChange={(checked) => {
            persist({
              ...prefs,
              channels: {
                ...prefs.channels,
                dmMessages: checked,
              },
            });
          }}
        />
      </div>
      <div
        data-testid="settings-notifications-mentions-label"
        className="settings-preference-row"
      >
        <span className="settings-preference-copy">
          <span className="settings-preference-title">
            {t("settings.notifications.mentions")}
          </span>
          <span className="muted settings-preference-help">
            {t("settings.notifications.mentions.help")}
          </span>
        </span>
        <SettingsPreferenceToggle
          testId="settings-notifications-mentions"
          ariaLabel={t("settings.notifications.mentions")}
          checked={prefs.channels.mentions}
          disabled={!prefs.enabled}
          onCheckedChange={(checked) => {
            persist({
              ...prefs,
              channels: {
                ...prefs.channels,
                mentions: checked,
              },
            });
          }}
        />
      </div>
      <div
        data-testid="settings-notifications-system-label"
        className="settings-preference-row"
      >
        <span className="settings-preference-copy">
          <span className="settings-preference-title">
            {t("settings.notifications.systemAlerts")}
          </span>
          <span className="muted settings-preference-help">
            {t("settings.notifications.systemAlerts.help")}
          </span>
        </span>
        <SettingsPreferenceToggle
          testId="settings-notifications-system"
          ariaLabel={t("settings.notifications.systemAlerts")}
          checked={prefs.channels.systemAlerts}
          disabled={!prefs.enabled}
          onCheckedChange={(checked) => {
            persist({
              ...prefs,
              channels: {
                ...prefs.channels,
                systemAlerts: checked,
              },
            });
          }}
        />
      </div>
      <SettingsActionDock testId="settings-notifications-actions">
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="settings-notifications-refresh"
          onClick={() => {
            setPrefs(readRemasterNotificationPreferences(props.profileId));
            setStatus(t("settings.notifications.refreshed"));
          }}
        >
          {t("settings.notifications.refresh")}
        </Button>
      </SettingsActionDock>
      {status ? (
        <p className="muted" data-testid="settings-notifications-status">{status}</p>
      ) : null}
    </aside>
  );
}
