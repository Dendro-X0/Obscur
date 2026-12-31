/**
 * P2.3 — Settings Support surface (stranger-facing).
 * Version · limitations · updates · help · recovery.
 * Soft invent false · no lab soak panel · ≠ invent crash telemetry / updater Pass.
 */

import { useState } from "react";
import { Button } from "@dweb/ui-kit/button";
import { useRemasterI18n } from "../i18n/RemasterI18nProvider";
import { SettingsSectionCard } from "./SettingsSectionCard";
import {
  SUPPORT_SURFACE_CHANNEL,
  SUPPORT_SURFACE_ISSUES_URL,
  SUPPORT_SURFACE_PACKAGE_VERSION,
  SUPPORT_SURFACE_RELEASE_TAG,
  SUPPORT_SURFACE_RELEASES_URL,
} from "./support-surface-version";

async function copyText(value: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch {
    return false;
  }
}

export function SupportSurfacePanel() {
  const { t } = useRemasterI18n();
  const [copied, setCopied] = useState<string | null>(null);

  const onCopy = async (label: string, value: string): Promise<void> => {
    const ok = await copyText(value);
    setCopied(ok ? label : null);
  };

  return (
    <div
      className="support-surface-panel"
      data-testid="support-surface-panel"
      data-p23="p23"
      data-lab-soak-panel="false"
    >
      <SettingsSectionCard
        title={t("settings.support.version.title")}
        testId="settings-support-version-card"
        surface="flush"
      >
        <p className="muted" data-testid="settings-support-version-lede">
          {t("settings.support.version.lede")}
        </p>
        <dl className="settings-support-dl" data-testid="settings-support-version-dl">
          <div>
            <dt>{t("settings.support.version.package")}</dt>
            <dd data-testid="settings-support-package-version">
              {SUPPORT_SURFACE_PACKAGE_VERSION}
            </dd>
          </div>
          <div>
            <dt>{t("settings.support.version.release")}</dt>
            <dd data-testid="settings-support-release-tag">
              {SUPPORT_SURFACE_RELEASE_TAG}
            </dd>
          </div>
          <div>
            <dt>{t("settings.support.version.channel")}</dt>
            <dd data-testid="settings-support-channel">{SUPPORT_SURFACE_CHANNEL}</dd>
          </div>
        </dl>
      </SettingsSectionCard>

      <SettingsSectionCard
        title={t("settings.support.limitations.title")}
        testId="settings-support-limitations-card"
        surface="flush"
      >
        <p className="muted" data-testid="settings-support-limitations-lede">
          {t("settings.support.limitations.lede")}
        </p>
        <ul data-testid="settings-support-limitations-list">
          <li>{t("settings.support.limitations.item.keys")}</li>
          <li>{t("settings.support.limitations.item.carriers")}</li>
          <li>{t("settings.support.limitations.item.video")}</li>
        </ul>
      </SettingsSectionCard>

      <SettingsSectionCard
        title={t("settings.support.updates.title")}
        testId="settings-support-updates-card"
        surface="flush"
      >
        <p className="muted" data-testid="settings-support-updates-lede">
          {t("settings.support.updates.lede")}
        </p>
      </SettingsSectionCard>

      <SettingsSectionCard
        title={t("settings.support.help.title")}
        testId="settings-support-help-card"
        surface="flush"
      >
        <p className="muted" data-testid="settings-support-help-lede">
          {t("settings.support.help.lede")}
        </p>
        <div className="settings-rail-row" data-testid="settings-support-releases-row">
          <p className="muted break-all" data-testid="settings-support-releases-url">
            {SUPPORT_SURFACE_RELEASES_URL}
          </p>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="settings-support-copy-releases"
            onClick={() => void onCopy("releases", SUPPORT_SURFACE_RELEASES_URL)}
          >
            {t("settings.support.help.copy")}
          </Button>
        </div>
        <div className="settings-rail-row" data-testid="settings-support-issues-row">
          <p className="muted break-all" data-testid="settings-support-issues-url">
            {SUPPORT_SURFACE_ISSUES_URL}
          </p>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="settings-support-copy-issues"
            onClick={() => void onCopy("issues", SUPPORT_SURFACE_ISSUES_URL)}
          >
            {t("settings.support.help.copy")}
          </Button>
        </div>
        {copied ? (
          <p className="muted" data-testid="settings-support-copied" role="status">
            {t("settings.support.help.copied")}
          </p>
        ) : null}
      </SettingsSectionCard>

      <SettingsSectionCard
        title={t("settings.support.recovery.title")}
        testId="settings-support-recovery-card"
        surface="flush"
      >
        <p className="muted" data-testid="settings-support-recovery-lede">
          {t("settings.support.recovery.lede")}
        </p>
      </SettingsSectionCard>
    </div>
  );
}
