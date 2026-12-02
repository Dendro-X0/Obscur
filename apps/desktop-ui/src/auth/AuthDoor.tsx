import { useCallback, useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react";
import type { DeviceUnlockPort } from "@dweb/auth/ports/device-unlock-port";
import type { Passphrase } from "@dweb/crypto/passphrase";
import type { PublicKeyHex } from "@dweb/crypto/public-key-hex";
import { Button } from "@dweb/ui-kit/button";
import { Input } from "@dweb/ui-kit/input";
import { Label } from "@dweb/ui-kit/label";
import {
  beginAuthDoorUnlock,
  createLockedAuthDoorSession,
  clearAuthDoorBindPending,
  isAuthDoorShellReady,
  lockAuthDoorSession,
  unlockAuthDoorWithPassphrase,
  type AuthDoorSession,
} from "./auth-door-session";
import { LAB_AUTH_DOOR_DEFAULTS } from "./lab-device-unlock-port";
import { REMASTER_AUTH_META } from "../remaster-honesty-copy";
import { createLabProfilesStorePorts } from "../profiles/lab-profiles-store-ports";
import { createNativeProfilesStorePorts } from "../profiles/native-profiles-store-ports";
import { dispatchRemasterOpenProfilesManage } from "../profiles/open-profiles-manage-event";
import { resolveDesktopUiProfilesStorePorts } from "../profiles/resolve-profiles-store-ports";
import type { RemasterTitleBarChrome } from "../shell/title-bar-chrome";
import { isDesktopUiTauriShell } from "../shell/window-tauri";
import {
  readViteSettingsResidue,
  viteSettingsDisplayName,
  VITE_SETTINGS_RESIDUE_CHANGED_EVENT,
} from "../settings/vite-settings-residue";
import {
  createVitePassphraseIdentity,
  maybeInvokeNativeStorageLock,
  readViteIdentityRecord,
} from "./vite-passphrase-device-unlock";
import {
  assertUnlockRateLimit,
  clearUnlockRateLimit,
  recordUnlockFailure,
  UnlockRateLimitError,
} from "./unlock-attempt-rate-limit";

/**
 * Cut 3 / 11.2 / OB2 / K2e / V2 / HFR2 — Vite AuthDoor (unlock + empty-device create + native lock).
 * HFR2: human stranger copy · cue-mine retired · MASTER auth card · unlock ≠ Continuity Pass invent.
 */

export type AuthDoorProps = Readonly<{
  deviceUnlock: DeviceUnlockPort;
  profileId?: string;
  expectedPublicKeyHex?: string;
  /** Lab-only: simulate Single-door Slice A bind pending after unlock. */
  simulateBindPendingAfterUnlock?: boolean;
  /** Cut 3.3 — shell mounts only when auth shell ready gate is true. */
  renderShell?: (params: Readonly<{
    session: AuthDoorSession;
    onLock: () => void;
  }>) => ReactNode;
  /** R12 — unlocked TitleBar profile chrome. */
  onTitleBarChromeChange?: (chrome: RemasterTitleBarChrome | null) => void;
}>;

export function AuthDoor(props: AuthDoorProps) {
  const profileId = props.profileId ?? LAB_AUTH_DOOR_DEFAULTS.profileId;
  const stored = readViteIdentityRecord(profileId);
  const initialExpected = (stored?.publicKeyHex
    ?? props.expectedPublicKeyHex
    ?? "") as PublicKeyHex;

  const [session, setSession] = useState<AuthDoorSession>(() => (
    createLockedAuthDoorSession({
      profileId,
      expectedPublicKeyHex: initialExpected,
    })
  ));
  const [passphrase, setPassphrase] = useState("");
  const [confirmPassphrase, setConfirmPassphrase] = useState("");
  const [createBusy, setCreateBusy] = useState(false);
  const [createError, setCreateError] = useState<string | null>(null);
  const [mode, setMode] = useState<"unlock" | "create">(() => (
    stored ? "unlock" : "create"
  ));
  const [settingsTick, setSettingsTick] = useState(0);
  const shellReady = useMemo(() => isAuthDoorShellReady(session), [session]);
  const hasIdentity = Boolean(readViteIdentityRecord(profileId) || session.expectedPublicKeyHex);
  const onTitleBarChromeChange = props.onTitleBarChromeChange;

  const onLock = useCallback((): void => {
    void (async () => {
      await maybeInvokeNativeStorageLock({ profileId });
      setSession((current) => lockAuthDoorSession(current));
    })();
  }, [profileId]);

  useEffect(() => {
    const onResidue = (): void => {
      setSettingsTick((tick) => tick + 1);
    };
    if (typeof window !== "undefined") {
      window.addEventListener(VITE_SETTINGS_RESIDUE_CHANGED_EVENT, onResidue);
    }
    return () => {
      if (typeof window !== "undefined") {
        window.removeEventListener(VITE_SETTINGS_RESIDUE_CHANGED_EVENT, onResidue);
      }
    };
  }, []);

  const profilesStorePorts = useMemo(
    () => resolveDesktopUiProfilesStorePorts({
      isNativeRuntime: isDesktopUiTauriShell(),
      labPorts: createLabProfilesStorePorts({
        activeProfileId: profileId,
        activeLabel: viteSettingsDisplayName(readViteSettingsResidue(profileId)),
      }),
      nativePorts: createNativeProfilesStorePorts(),
    }).ports,
    [profileId, settingsTick],
  );

  useEffect(() => {
    if (!onTitleBarChromeChange) {
      return;
    }
    if (!shellReady) {
      onTitleBarChromeChange(null);
      return;
    }
    void settingsTick;
    const displayName = viteSettingsDisplayName(readViteSettingsResidue(profileId));
    onTitleBarChromeChange({
      profileId,
      displayName,
      onLock,
      profilesStorePorts,
      onOpenProfilesManage: dispatchRemasterOpenProfilesManage,
    });
    return () => {
      onTitleBarChromeChange(null);
    };
  }, [shellReady, profileId, onLock, onTitleBarChromeChange, settingsTick, profilesStorePorts]);

  const onUnlock = async (event: FormEvent) => {
    event.preventDefault();
    try {
      assertUnlockRateLimit(profileId);
    } catch (error) {
      const message = error instanceof UnlockRateLimitError
        ? error.message
        : (error instanceof Error ? error.message : "Unlock rate limited");
      setSession((current) => ({
        ...current,
        phase: "locked",
        errorMessage: message,
      }));
      return;
    }
    setSession((current) => beginAuthDoorUnlock(current));
    const next = await unlockAuthDoorWithPassphrase({
      session,
      deviceUnlock: props.deviceUnlock,
      passphrase: passphrase as Passphrase,
      devicePasswordBindPendingAfterUnlock: props.simulateBindPendingAfterUnlock === true,
    });
    if (isAuthDoorShellReady(next) || next.phase === "bind_pending") {
      clearUnlockRateLimit(profileId);
      setPassphrase("");
    } else if (next.errorMessage) {
      recordUnlockFailure(profileId);
    }
    setSession(next);
  };

  const onCreate = async (event: FormEvent) => {
    event.preventDefault();
    setCreateError(null);
    if (passphrase.trim() !== confirmPassphrase.trim()) {
      setCreateError("Passphrases do not match");
      return;
    }
    setCreateBusy(true);
    try {
      const record = await createVitePassphraseIdentity({
        profileId,
        passphrase: passphrase as Passphrase,
      });
      const locked = createLockedAuthDoorSession({
        profileId,
        expectedPublicKeyHex: record.publicKeyHex as PublicKeyHex,
      });
      setSession(beginAuthDoorUnlock(locked));
      const unlocked = await unlockAuthDoorWithPassphrase({
        session: locked,
        deviceUnlock: props.deviceUnlock,
        passphrase: passphrase as Passphrase,
        devicePasswordBindPendingAfterUnlock: false,
      });
      setSession(unlocked);
      setPassphrase("");
      setConfirmPassphrase("");
      setMode("unlock");
    } catch (error) {
      setCreateError(error instanceof Error ? error.message : "Create account failed");
      setSession((current) => ({
        ...current,
        phase: "locked",
        errorMessage: null,
      }));
    } finally {
      setCreateBusy(false);
    }
  };

  if (shellReady) {
    if (props.renderShell) {
      return (
        <div data-testid="auth-door-shell-ready" data-obscur-visual="hfr2">
          {props.renderShell({ session, onLock })}
        </div>
      );
    }
    return (
      <section
        className="auth-panel auth-door-surface"
        data-testid="auth-door-shell-ready"
        data-obscur-visual="hfr2"
      >
        <p className="brand" data-testid="auth-shell-ready-brand">Obscur</p>
        <h1 data-testid="auth-shell-ready-title">Ready</h1>
        <p className="lede" data-testid="auth-shell-ready-lede">
          Your device is unlocked. Messages open next.
        </p>
        <p className="meta" data-testid="auth-shell-ready-meta">profile · {session.profileId}</p>
        <div className="auth-actions">
          <Button type="button" variant="outline" data-testid="auth-lock" onClick={onLock}>
            Lock
          </Button>
        </div>
      </section>
    );
  }

  if (session.phase === "bind_pending") {
    return (
      <section
        className="auth-panel auth-door-surface"
        data-testid="auth-door-bind-pending"
        data-obscur-visual="hfr2"
      >
        <p className="brand" data-testid="auth-bind-brand">Obscur</p>
        <h1 data-testid="auth-bind-title">Finish device setup</h1>
        <p className="lede" data-testid="auth-bind-lede">
          One more step to secure this device. Messages stay closed until setup finishes.
        </p>
        <div className="auth-actions">
          <Button
            type="button"
            data-testid="auth-bind-complete"
            onClick={() => setSession((current) => clearAuthDoorBindPending(current))}
          >
            Complete bind (lab)
          </Button>
        </div>
      </section>
    );
  }

  if (mode === "create" || !hasIdentity) {
    return (
      <section
        className="auth-panel auth-door-surface"
        data-testid="auth-door-create"
        data-obscur-visual="hfr2"
      >
        <p className="brand" data-testid="auth-create-brand">Obscur</p>
        <h1 data-testid="auth-create-title">Create account</h1>
        <p className="lede" data-testid="auth-create-lede">
          Choose a passphrase for this device. Keys stay local — restoring another machine is a
          separate Continuity step later.
        </p>
        <form className="auth-form" onSubmit={(event) => void onCreate(event)}>
          <div className="auth-field">
            <Label htmlFor="auth-create-passphrase" data-testid="auth-create-passphrase-label">
              Device passphrase
            </Label>
            <Input
              id="auth-create-passphrase"
              data-testid="auth-create-passphrase"
              type="password"
              autoComplete="new-password"
              value={passphrase}
              onChange={(event) => setPassphrase(event.target.value)}
              disabled={createBusy}
              required
            />
          </div>
          <div className="auth-field">
            <Label
              htmlFor="auth-create-passphrase-confirm"
              data-testid="auth-create-passphrase-confirm-label"
            >
              Confirm passphrase
            </Label>
            <Input
              id="auth-create-passphrase-confirm"
              data-testid="auth-create-passphrase-confirm"
              type="password"
              autoComplete="new-password"
              value={confirmPassphrase}
              onChange={(event) => setConfirmPassphrase(event.target.value)}
              disabled={createBusy}
              required
            />
          </div>
          {createError ? (
            <p className="auth-error" role="alert" data-testid="auth-create-error">
              {createError}
            </p>
          ) : null}
          <div className="auth-actions">
            <Button
              type="submit"
              data-testid="auth-create-submit"
              disabled={createBusy || passphrase.length === 0}
            >
              {createBusy ? "Creating…" : "Create account"}
            </Button>
          </div>
        </form>
        {hasIdentity ? (
          <div className="auth-actions">
            <Button
              type="button"
              variant="outline"
              data-testid="auth-switch-unlock"
              onClick={() => setMode("unlock")}
            >
              Unlock existing instead
            </Button>
          </div>
        ) : null}
        <p className="meta" data-testid="auth-create-meta">{REMASTER_AUTH_META}</p>
      </section>
    );
  }

  return (
    <section
      className="auth-panel auth-door-surface"
      data-testid="auth-door-locked"
      data-obscur-visual="hfr2"
    >
      <p className="brand" data-testid="auth-unlock-brand">Obscur</p>
      <h1 data-testid="auth-unlock-title">Unlock</h1>
      <p className="lede" data-testid="auth-unlock-lede">
        Enter your passphrase to open Obscur on this device. A wiped computer needs Continuity —
        unlock alone does not restore it.
      </p>
      <form className="auth-form" onSubmit={(event) => void onUnlock(event)}>
        <div className="auth-field">
          <Label htmlFor="auth-unlock-passphrase" data-testid="auth-unlock-passphrase-label">
            Passphrase
          </Label>
          <Input
            id="auth-unlock-passphrase"
            data-testid="auth-unlock-passphrase"
            type="password"
            autoComplete="current-password"
            value={passphrase}
            onChange={(event) => setPassphrase(event.target.value)}
            disabled={session.phase === "unlocking"}
            required
          />
        </div>
        {session.errorMessage ? (
          <p className="auth-error" role="alert" data-testid="auth-unlock-error">
            {session.errorMessage}
          </p>
        ) : null}
        <div className="auth-actions">
          <Button
            type="submit"
            data-testid="auth-unlock-submit"
            disabled={session.phase === "unlocking" || passphrase.length === 0}
          >
            {session.phase === "unlocking" ? "Unlocking…" : "Unlock"}
          </Button>
        </div>
      </form>
      <div className="auth-actions">
        <Button
          type="button"
          variant="outline"
          data-testid="auth-switch-create"
          onClick={() => setMode("create")}
        >
          Create new account instead
        </Button>
      </div>
      <p className="meta" data-testid="auth-unlock-meta">{REMASTER_AUTH_META}</p>
    </section>
  );
}
