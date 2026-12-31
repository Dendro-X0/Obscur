/**
 * B5p / HFR25 — Settings push token UI (local register/clear/status).
 * Invent laundry soaked · ≠ push delivery Pass · ≠ Tor Verified.
 */

import { useEffect, useState } from "react";
import { Button } from "@dweb/ui-kit/button";
import { Input } from "@dweb/ui-kit/input";
import type { ProductSignalsPorts } from "../product-signals";
import { HUMAN_FIRST_HFR25_STAMP } from "../human-first-remaster-hfr25";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import { SettingsActionDock } from "./SettingsActionDock";

export type PushNotificationsPanelProps = Readonly<{
  ports: ProductSignalsPorts;
}>;

const shortToken = (token: string): string => {
  const trimmed = token.trim();
  if (trimmed.length <= 16) {
    return trimmed;
  }
  return `${trimmed.slice(0, 8)}…${trimmed.slice(-4)}`;
};

export function PushNotificationsPanel(props: PushNotificationsPanelProps) {
  const [tokenDraft, setTokenDraft] = useState("");
  const [registered, setRegistered] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const refresh = async (): Promise<void> => {
    const current = await props.ports.getPushToken();
    setRegistered(current);
  };

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      try {
        await refresh();
        if (!cancelled) {
          setError(null);
        }
      } catch (err) {
        if (!cancelled) {
          setRegistered(null);
          setError(err instanceof Error ? err.message : String(err));
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [props.ports]);

  const run = async (action: () => Promise<void>, okStatus: string): Promise<void> => {
    setBusy(true);
    setError(null);
    try {
      await action();
      await refresh();
      setStatus(okStatus);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
      setStatus(null);
    } finally {
      setBusy(false);
    }
  };

  return (
    <aside
      className={`push-notifications-panel push-notifications-panel--${PRE_BETA8_VISUAL_PORT_STAMP} settings-section-card`}
      data-testid="settings-push-notifications"
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-obscur-visual={`${HUMAN_FIRST_HFR25_STAMP} ${PRE_BETA8_VISUAL_PORT_STAMP}`}
    >
      <h3 className="settings-section-card-title" data-testid="settings-push-title">
        Push notifications
      </h3>
      <p className="muted" data-testid="settings-push-lede">
        Store a device token on this profile for local notification wiring.
      </p>
      <p
        className="muted"
        data-testid="settings-push-honesty"
        data-lab-soak-panel="true"
      >
        Device token stored on this profile only · push delivery Pass not claimed · ≠ Tor Verified.
      </p>
      <p data-testid="settings-push-status">
        {registered
          ? `Registered · ${shortToken(registered)}`
          : "No token registered on this device"}
      </p>
      <label className="auth-field" data-testid="settings-push-token-label">
        Device token
        <Input
          data-testid="settings-push-token-input"
          value={tokenDraft}
          disabled={busy}
          placeholder="Paste or type a local token"
          onChange={(event) => setTokenDraft(event.target.value)}
        />
      </label>
      <SettingsActionDock testId="settings-push-actions">
        <Button
          type="button"
          size="sm"
          variant="outline"
          disabled={busy || !registered}
          data-testid="settings-push-clear"
          onClick={() => {
            void run(
              () => props.ports.clearPushToken(),
              "Push token cleared · push delivery Pass not claimed",
            );
          }}
        >
          Clear token
        </Button>
        <Button
          type="button"
          size="sm"
          disabled={busy || !tokenDraft.trim()}
          data-testid="settings-push-register"
          onClick={() => {
            const next = tokenDraft.trim();
            void run(async () => {
              await props.ports.registerPushToken(next);
              setTokenDraft("");
            }, "Push token registered locally · push delivery Pass not claimed");
          }}
        >
          Register token
        </Button>
      </SettingsActionDock>
      {status ? (
        <p className="muted" data-testid="settings-push-action-status">{status}</p>
      ) : null}
      {error ? (
        <p className="error" data-testid="settings-push-error">{error}</p>
      ) : null}
    </aside>
  );
}
