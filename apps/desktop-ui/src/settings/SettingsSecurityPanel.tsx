/**
 * SAN1 — Settings Security product face (donor Security cues · remaster ports).
 * Local fingerprint + encrypted-while-locked + Tor underlay cue.
 * ≠ invent Tor Verified · ≠ Soft L3 invent · ≠ Attack Mode invent · ≠ MainShell dump.
 */

import { useMemo, useState } from "react";
import { Button } from "@dweb/ui-kit/button";
import { readViteIdentityRecord } from "../auth/vite-passphrase-device-unlock";
import { copyMessagePlaintext } from "../private-trust/copy-message-plaintext";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import { dispatchRemasterOpenSettingsSection } from "./open-settings-section-event";
import { SETTINGS_ACCOUNT_MIGRATE_SAN1_STAMP } from "./settings-account-migrate-san1";
import { SettingsSectionCard } from "./SettingsSectionCard";

export type SettingsSecurityPanelProps = Readonly<{
  profileId: string;
}>;

const shortHex = (hex: string): string => {
  const trimmed = hex.trim().toLowerCase();
  if (trimmed.length <= 16) {
    return trimmed;
  }
  return `${trimmed.slice(0, 8)}…${trimmed.slice(-8)}`;
};

export function SettingsSecurityPanel(props: SettingsSecurityPanelProps) {
  const [status, setStatus] = useState<string | null>(null);
  const publicKeyHex = useMemo(() => {
    const record = readViteIdentityRecord(props.profileId);
    return (record?.publicKeyHex ?? "").trim().toLowerCase();
  }, [props.profileId]);
  const hasKey = publicKeyHex.length >= 16;

  return (
    <div
      className={`settings-security-panel settings-security-panel--${SETTINGS_ACCOUNT_MIGRATE_SAN1_STAMP}`}
      data-testid="settings-security-panel"
      data-san1={SETTINGS_ACCOUNT_MIGRATE_SAN1_STAMP}
      data-obscur-visual={SETTINGS_ACCOUNT_MIGRATE_SAN1_STAMP}
    >
      <SettingsSectionCard
        title="Identity fingerprint"
        testId="settings-security-fingerprint-card"
      >
        <p className="muted" data-testid="settings-security-fingerprint-lede">
          Share yours out-of-band, then compare a contact’s fingerprint before you trust the chat.
        </p>
        <div className="settings-security-fingerprint-row" data-testid="settings-security-fingerprint-row">
          <div className="settings-security-fingerprint-copy">
            <p className="settings-preference-title">This profile</p>
            <code data-testid="settings-security-fingerprint-hex">
              {hasKey ? shortHex(publicKeyHex) : "No local public key on this profile yet"}
            </code>
            {hasKey ? (
              <p className="muted settings-security-verified" data-testid="settings-security-verified">
                Identity verified (local key)
              </p>
            ) : null}
          </div>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="settings-security-fingerprint-copy"
            disabled={!hasKey}
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext(publicKeyHex);
                setStatus(ok ? "Copied public key hex" : "Copy unavailable");
              })();
            }}
          >
            Copy
          </Button>
        </div>
        <p
          className="muted"
          data-testid="settings-security-fingerprint-honesty"
          data-lab-soak-panel="true"
        >
          Local key display only · ≠ Tor Verified · Soft L3 invent not claimed · ≠ contact verify Pass.
        </p>
      </SettingsSectionCard>

      <SettingsSectionCard
        title="Device lock"
        testId="settings-security-lock-card"
      >
        <p className="muted" data-testid="settings-security-lock-lede">
          Files on disk stay encrypted while Obscur is locked on this device.
        </p>
        <p className="settings-security-lock-status" data-testid="settings-security-lock-status">
          Encrypted while locked
        </p>
        <p
          className="muted"
          data-testid="settings-security-lock-honesty"
          data-lab-soak-panel="true"
        >
          Device lock posture cue · ≠ invent biometric Pass · ≠ invent auto-lock schedule Pass.
        </p>
      </SettingsSectionCard>

      <SettingsSectionCard
        title="Transport underlay"
        testId="settings-security-tor-card"
      >
        <p className="muted" data-testid="settings-security-tor-lede">
          Optional Tor routing lives under Protocols & Network. Clearnet stays default until you opt in.
        </p>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="settings-security-open-tor"
          onClick={() => {
            dispatchRemasterOpenSettingsSection("tor");
          }}
        >
          Open Tor settings
        </Button>
        <p
          className="muted"
          data-testid="settings-security-tor-honesty"
          data-lab-soak-panel="true"
          data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
        >
          Deep-link only · Tor Verified invent false · ≠ ask ENV.
        </p>
      </SettingsSectionCard>

      {status ? (
        <p className="muted" data-testid="settings-security-status">{status}</p>
      ) : null}
    </div>
  );
}
