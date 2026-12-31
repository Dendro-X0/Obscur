import { useCallback, useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react";
import type { DeviceUnlockPort } from "@dweb/auth/ports/device-unlock-port";
import type { Passphrase } from "@dweb/crypto/passphrase";
import type { PublicKeyHex } from "@dweb/crypto/public-key-hex";
import { Button } from "@dweb/ui-kit/button";
import { Input } from "@dweb/ui-kit/input";
import { Label } from "@dweb/ui-kit/label";
import {
  applyAuthDoorUnlockSuccess,
  beginAuthDoorUnlock,
  createLockedAuthDoorSession,
  clearAuthDoorBindPending,
  isAuthDoorShellReady,
  lockAuthDoorSession,
  unlockAuthDoorWithPassphrase,
  type AuthDoorSession,
} from "./auth-door-session";
import {
  clearAuthDoorShellLease,
  matchAuthDoorShellLease,
  writeAuthDoorShellLease,
} from "./auth-door-shell-lease";
import { LAB_AUTH_DOOR_DEFAULTS } from "./lab-device-unlock-port";
import { REMASTER_AUTH_META } from "../remaster-honesty-copy";
import {
  HUMAN_FIRST_HFR7_CREATE_LEDE,
  HUMAN_FIRST_HFR7_UNLOCK_LEDE,
} from "../human-first-remaster-hfr7";
import { useRemasterI18n } from "../i18n";
import { NATIVE_FACES_WAVE2_STAMP } from "../native-faces-wave2";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import {
  STRANGER_FIRST_IMPRESSION_WAVE10_COLD_START_HONESTY,
  STRANGER_FIRST_IMPRESSION_WAVE10_STAMP,
} from "../stranger-first-impression-wave10-auth";
import { createLabProfilesStorePorts } from "../profiles/lab-profiles-store-ports";
import { createNativeProfilesStorePorts } from "../profiles/native-profiles-store-ports";
import { dispatchRemasterOpenProfilesManage } from "../profiles/open-profiles-manage-event";
import { ProfilesPickerDoor } from "../profiles/ProfilesPickerDoor";
import { resolveDesktopUiProfilesStorePorts } from "../profiles/resolve-profiles-store-ports";
import { readProfilesPickerShowOnStartup } from "../product-faces-wave1";
import type { RemasterTitleBarChrome } from "../shell/title-bar-chrome";
import { isDesktopUiTauriShell } from "../shell/window-tauri";
import {
  readViteSettingsResidue,
  viteSettingsDisplayName,
  VITE_SETTINGS_RESIDUE_CHANGED_EVENT,
} from "../settings/vite-settings-residue";
import { ACCOUNT_SPINE_AS1_STAMP } from "../account-spine-as1";
import { PP1_STAMP } from "./durable-identity-appdata";
import {
  createVitePassphraseIdentity,
  hydrateViteIdentityRecordFromDurable,
  maybeBindKernelSessionLease,
  maybeInvokeNativeStorageLock,
  migrateViteIdentityRecordToProfileIfMissing,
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
 * HFR2: human stranger copy · cue-mine retired · unlock face seamless · unlock ≠ Continuity Pass invent.
 * Shell lease: sessionStorage resume after refresh · never stores passphrase.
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
  const { t } = useRemasterI18n();
  void HUMAN_FIRST_HFR7_CREATE_LEDE;
  void HUMAN_FIRST_HFR7_UNLOCK_LEDE;
  const authDoorSurfaceClass =
    "auth-panel auth-door-surface auth-door--sfi10 auth-door-surface--pb8v1";
  const profileId = props.profileId ?? LAB_AUTH_DOOR_DEFAULTS.profileId;
  const stored = migrateViteIdentityRecordToProfileIfMissing(profileId)
    ?? readViteIdentityRecord(profileId);
  const initialExpected = (stored?.publicKeyHex
    ?? props.expectedPublicKeyHex
    ?? "") as PublicKeyHex;

  const [session, setSession] = useState<AuthDoorSession>(() => {
    const locked = createLockedAuthDoorSession({
      profileId,
      expectedPublicKeyHex: initialExpected,
    });
    const lease = matchAuthDoorShellLease({
      profileId,
      expectedPublicKeyHex: initialExpected,
    });
    if (!lease) {
      return locked;
    }
    return applyAuthDoorUnlockSuccess(locked, {
      publicKeyHex: lease.publicKeyHex,
      devicePasswordBindPending: lease.devicePasswordBindPending,
    });
  });
  const [passphrase, setPassphrase] = useState("");
  const [confirmPassphrase, setConfirmPassphrase] = useState("");
  const [createBusy, setCreateBusy] = useState(false);
  const [createError, setCreateError] = useState<string | null>(null);
  const [mode, setMode] = useState<"unlock" | "create">(() => (
    stored ? "unlock" : "create"
  ));
  const [settingsTick, setSettingsTick] = useState(0);
  const [coldStartPickerOpen, setColdStartPickerOpen] = useState(false);
  const [unlockProfilesPickerOpen, setUnlockProfilesPickerOpen] = useState(false);
  const [coldStartResolved, setColdStartResolved] = useState(false);
  /** PP1 — wait for AppData sidecar hydrate before locking create vs unlock. */
  const [durableHydratePending, setDurableHydratePending] = useState(
    () => !stored && isDesktopUiTauriShell(),
  );
  const shellReady = useMemo(() => isAuthDoorShellReady(session), [session]);
  const hasIdentity = Boolean(
    migrateViteIdentityRecordToProfileIfMissing(profileId)
    || readViteIdentityRecord(profileId)
    || session.expectedPublicKeyHex,
  );

  useEffect(() => {
    if (!isDesktopUiTauriShell()) {
      setDurableHydratePending(false);
      return;
    }
    // Prefer AppData Argon2 even when localStorage holds `__obscur_native_only__`.
    const needsPreferPassphrase = !stored
      || (typeof stored.encryptedPrivateKey === "string"
        && (!stored.encryptedPrivateKey.trim().startsWith("{")
          || stored.encryptedPrivateKey === "__obscur_native_only__"));
    if (stored && !needsPreferPassphrase) {
      setDurableHydratePending(false);
      return;
    }
    let cancelled = false;
    void (async () => {
      const hydrated = await hydrateViteIdentityRecordFromDurable(profileId, {
        preferPassphraseMaterial: true,
      });
      if (cancelled) {
        return;
      }
      if (hydrated?.publicKeyHex) {
        const pubkey = hydrated.publicKeyHex as PublicKeyHex;
        setSession((current) => (
          createLockedAuthDoorSession({
            profileId: current.profileId,
            expectedPublicKeyHex: pubkey,
          })
        ));
        setMode("unlock");
      }
      setDurableHydratePending(false);
    })();
    return () => {
      cancelled = true;
    };
  }, [profileId, stored]);
  const onTitleBarChromeChange = props.onTitleBarChromeChange;

  const persistShellLease = useCallback((next: AuthDoorSession): void => {
    if (!next.publicKeyHex) {
      clearAuthDoorShellLease(profileId);
      return;
    }
    if (isAuthDoorShellReady(next) || next.phase === "bind_pending") {
      writeAuthDoorShellLease({
        profileId: next.profileId,
        publicKeyHex: next.publicKeyHex,
        devicePasswordBindPending: next.devicePasswordBindPending,
      });
      return;
    }
    clearAuthDoorShellLease(profileId);
  }, [profileId]);

  const onLock = useCallback((): void => {
    void (async () => {
      await maybeInvokeNativeStorageLock({ profileId });
      const { clearSessionSigningKey } = await import("./session-signing-key");
      clearSessionSigningKey(profileId);
      clearAuthDoorShellLease(profileId);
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
    if (shellReady || coldStartResolved || mode === "create" || !hasIdentity) {
      return;
    }
    let cancelled = false;
    void (async () => {
      try {
        if (!readProfilesPickerShowOnStartup()) {
          if (!cancelled) {
            setColdStartResolved(true);
          }
          return;
        }
        const snapshot = await profilesStorePorts.getIsolationSnapshot();
        if (cancelled) {
          return;
        }
        if (snapshot.profiles.length > 1) {
          setColdStartPickerOpen(true);
        }
        setColdStartResolved(true);
      } catch {
        if (!cancelled) {
          setColdStartResolved(true);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [
    shellReady,
    coldStartResolved,
    mode,
    hasIdentity,
    profilesStorePorts,
  ]);

  /** Shell lease restore / unlock → bind K40 kernel lease (unblocks sendDm). */
  useEffect(() => {
    if (!shellReady || !session.publicKeyHex) {
      return;
    }
    void maybeBindKernelSessionLease({
      profileId,
      publicKeyHex: session.publicKeyHex,
    });
  }, [shellReady, profileId, session.publicKeyHex]);

  useEffect(() => {
    if (!onTitleBarChromeChange) {
      return;
    }
    void settingsTick;
    const residue = readViteSettingsResidue(profileId);
    const displayName = viteSettingsDisplayName(residue);
    const avatarUrl = residue.avatarUrl.trim();
    if (!shellReady) {
      // Chrome-style: Profiles available on unlock gate without signing in.
      onTitleBarChromeChange({
        profileId,
        displayName,
        avatarUrl: avatarUrl || undefined,
        onLock: () => undefined,
        profilesStorePorts,
        onOpenProfilesManage: dispatchRemasterOpenProfilesManage,
        shellLocked: true,
      });
      return () => {
        onTitleBarChromeChange(null);
      };
    }
    onTitleBarChromeChange({
      profileId,
      displayName,
      avatarUrl: avatarUrl || undefined,
      publicKeyHex: session.publicKeyHex ?? session.expectedPublicKeyHex ?? undefined,
      onLock,
      profilesStorePorts,
      onOpenProfilesManage: dispatchRemasterOpenProfilesManage,
      shellLocked: false,
    });
    return () => {
      onTitleBarChromeChange(null);
    };
  }, [
    shellReady,
    profileId,
    onLock,
    onTitleBarChromeChange,
    settingsTick,
    profilesStorePorts,
    session.publicKeyHex,
    session.expectedPublicKeyHex,
  ]);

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
      persistShellLease(next);
    } else if (next.errorMessage) {
      recordUnlockFailure(profileId);
      clearAuthDoorShellLease(profileId);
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
      persistShellLease(unlocked);
      setPassphrase("");
      setConfirmPassphrase("");
      // Remount remaster module-level lab ports with empty CRM/chat Maps + new self pubkey.
      // Shell lease resumes unlocked · PP2 already cleared residue · Soft L3 invent false.
      if (typeof window !== "undefined" && typeof window.location?.reload === "function") {
        window.location.reload();
        return;
      }
      setSession(unlocked);
      setMode("unlock");
    } catch (error) {
      setCreateError(error instanceof Error ? error.message : "Create account failed");
      clearAuthDoorShellLease(profileId);
      setSession((current) => ({
        ...current,
        phase: "locked",
        errorMessage: null,
      }));
    } finally {
      setCreateBusy(false);
    }
  };

  if (durableHydratePending) {
    return (
      <section
        className={authDoorSurfaceClass}
        data-testid="auth-door-durable-hydrate"
        data-pp1={PP1_STAMP}
        data-as1={ACCOUNT_SPINE_AS1_STAMP}
        data-sfi10={STRANGER_FIRST_IMPRESSION_WAVE10_STAMP}
        data-obscur-visual={`hfr2 ${PRE_BETA8_VISUAL_PORT_STAMP}`}
        data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      >
        <p className="brand" data-testid="auth-hydrate-brand">{t("auth.brand")}</p>
        <h1 data-testid="auth-hydrate-title">Restoring account</h1>
        <p className="lede" data-testid="auth-hydrate-lede">
          Looking for a saved identity on this computer…
        </p>
      </section>
    );
  }

  if (shellReady) {
    if (props.renderShell) {
      return (
        <div
          data-testid="auth-door-shell-ready"
          data-obscur-visual={`hfr2 ${PRE_BETA8_VISUAL_PORT_STAMP}`}
        data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
          data-pp1={PP1_STAMP}
          data-as1={ACCOUNT_SPINE_AS1_STAMP}
        >
          {props.renderShell({ session, onLock })}
        </div>
      );
    }
    return (
      <section
        className={authDoorSurfaceClass}
        data-testid="auth-door-shell-ready"
        data-sfi10={STRANGER_FIRST_IMPRESSION_WAVE10_STAMP}
        data-obscur-visual={`hfr2 ${PRE_BETA8_VISUAL_PORT_STAMP}`}
        data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      >
        <p className="brand" data-testid="auth-shell-ready-brand">{t("auth.brand")}</p>
        <h1 data-testid="auth-shell-ready-title">{t("auth.ready.title")}</h1>
        <p className="lede" data-testid="auth-shell-ready-lede">
          {t("auth.ready.lede")}
        </p>
        <p className="meta" data-testid="auth-shell-ready-meta">
          {t("auth.ready.meta").replace("{id}", session.profileId)}
        </p>
        <div className="auth-actions">
          <Button type="button" variant="outline" data-testid="auth-lock" onClick={onLock}>
            {t("auth.lock")}
          </Button>
        </div>
      </section>
    );
  }

  if (session.phase === "bind_pending") {
    return (
      <section
        className={authDoorSurfaceClass}
        data-testid="auth-door-bind-pending"
        data-sfi10={STRANGER_FIRST_IMPRESSION_WAVE10_STAMP}
        data-obscur-visual={`hfr2 ${PRE_BETA8_VISUAL_PORT_STAMP}`}
        data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      >
        <p className="brand" data-testid="auth-bind-brand">{t("auth.brand")}</p>
        <h1 data-testid="auth-bind-title">{t("auth.bind.title")}</h1>
        <p className="lede" data-testid="auth-bind-lede">
          {t("auth.bind.lede")}
        </p>
        <div className="auth-actions">
          <Button
            type="button"
            data-testid="auth-bind-complete"
            onClick={() => {
              setSession((current) => {
                const next = clearAuthDoorBindPending(current);
                persistShellLease(next);
                return next;
              });
            }}
          >
            {t("auth.bind.complete")}
          </Button>
        </div>
      </section>
    );
  }

  // Empty-device defaults to create · user can always open Unlock (alias migrate may fill material).
  if (mode === "create") {
    return (
      <section
        className={authDoorSurfaceClass}
        data-testid="auth-door-create"
        data-sfi10={STRANGER_FIRST_IMPRESSION_WAVE10_STAMP}
        data-obscur-visual={`hfr7 ${PRE_BETA8_VISUAL_PORT_STAMP}`}
        data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      >
        <header className="auth-door-hero">
          <p className="brand" data-testid="auth-create-brand">{t("auth.brand")}</p>
          <h1 data-testid="auth-create-title">{t("auth.create.title")}</h1>
          <p className="lede" data-testid="auth-create-lede">
            {t("auth.create.lede")}
          </p>
        </header>
        <form className="auth-form" onSubmit={(event) => void onCreate(event)}>
          <div className="auth-field">
            <Label htmlFor="auth-create-passphrase" data-testid="auth-create-passphrase-label">
              {t("auth.create.passphrase")}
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
              {t("auth.create.confirm")}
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
          <div className="auth-actions auth-actions--primary">
            <Button
              type="submit"
              data-testid="auth-create-submit"
              disabled={createBusy || passphrase.length === 0}
            >
              {createBusy ? t("auth.create.busy") : t("auth.create.submit")}
            </Button>
          </div>
        </form>
        <div className="auth-actions auth-actions--secondary">
          <Button
            type="button"
            variant="ghost"
            data-testid="auth-switch-unlock"
            onClick={() => {
              const migrated = migrateViteIdentityRecordToProfileIfMissing(profileId);
              if (migrated?.publicKeyHex) {
                setSession((current) => ({
                  ...current,
                  expectedPublicKeyHex: migrated.publicKeyHex as PublicKeyHex,
                  errorMessage: null,
                }));
              }
              setMode("unlock");
            }}
          >
            {t("auth.create.switchUnlock")}
          </Button>
        </div>
        <p className="meta" data-testid="auth-create-meta">{t("auth.meta")}</p>
        <p
          className="sr-only"
          data-lab-soak-panel="true"
          data-testid="auth-create-meta-lab"
        >
          {REMASTER_AUTH_META}
        </p>
      </section>
    );
  }

  if (!hasIdentity) {
    return (
      <section
        className={authDoorSurfaceClass}
        data-testid="auth-door-locked"
        data-sfi10={STRANGER_FIRST_IMPRESSION_WAVE10_STAMP}
        data-obscur-visual={`hfr7 ${PRE_BETA8_VISUAL_PORT_STAMP}`}
        data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      >
        <header className="auth-door-hero">
          <p className="brand" data-testid="auth-unlock-brand">{t("auth.brand")}</p>
          <h1 data-testid="auth-unlock-title">{t("auth.unlock.title")}</h1>
          <p className="lede" data-testid="auth-unlock-lede">
            {t("auth.unlock.lede")}
          </p>
        </header>
        <p className="auth-error" role="alert" data-testid="auth-unlock-empty">
          No unlock material on this profile yet. Create an account or pick another profile.
        </p>
        <div className="auth-actions auth-actions--secondary">
          <Button
            type="button"
            variant="outline"
            data-testid="auth-unlock-profiles"
            onClick={() => setUnlockProfilesPickerOpen(true)}
          >
            Profiles
          </Button>
          <Button
            type="button"
            variant="ghost"
            data-testid="auth-switch-create"
            onClick={() => setMode("create")}
          >
            {t("auth.unlock.switchCreate")}
          </Button>
        </div>
        <ProfilesPickerDoor
          open={unlockProfilesPickerOpen}
          ports={profilesStorePorts}
          activeProfileId={profileId}
          onClose={() => setUnlockProfilesPickerOpen(false)}
          onAdvanced={() => {
            setUnlockProfilesPickerOpen(false);
            dispatchRemasterOpenProfilesManage();
          }}
        />
      </section>
    );
  }

  if (coldStartPickerOpen) {
    return (
      <div
        className="auth-profiles-cold-start-host auth-door--sfi10"
        data-testid="auth-door-locked"
        data-obscur-visual={`hfr7 ${PRE_BETA8_VISUAL_PORT_STAMP}`}
        data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
        data-native-faces={NATIVE_FACES_WAVE2_STAMP}
        data-sfi10={STRANGER_FIRST_IMPRESSION_WAVE10_STAMP}
        data-auth-profiles-cold-start="open"
      >
        <p className="sr-only" data-testid="auth-profiles-cold-start-honesty">
          {STRANGER_FIRST_IMPRESSION_WAVE10_COLD_START_HONESTY}
        </p>
        <p
          className="sr-only"
          data-lab-soak-panel="true"
          data-testid="auth-profiles-cold-start-honesty-lab"
        >
          Profiles cold-start when Show on startup and multiple profiles · multi-profile Pass not claimed
        </p>
        <ProfilesPickerDoor
          open
          ports={profilesStorePorts}
          activeProfileId={profileId}
          onClose={() => setColdStartPickerOpen(false)}
          onAdvanced={() => {
            setColdStartPickerOpen(false);
            dispatchRemasterOpenProfilesManage();
          }}
        />
      </div>
    );
  }

  return (
    <section
      className={authDoorSurfaceClass}
      data-testid="auth-door-locked"
      data-obscur-visual={`hfr7 ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-native-faces={NATIVE_FACES_WAVE2_STAMP}
      data-pp1={PP1_STAMP}
      data-as1={ACCOUNT_SPINE_AS1_STAMP}
      data-sfi10={STRANGER_FIRST_IMPRESSION_WAVE10_STAMP}
      data-auth-profiles-cold-start="idle"
    >
      <header className="auth-door-hero">
        <p className="brand" data-testid="auth-unlock-brand">{t("auth.brand")}</p>
        <h1 data-testid="auth-unlock-title">{t("auth.unlock.title")}</h1>
        <p className="lede" data-testid="auth-unlock-lede">
          {t("auth.unlock.lede")}
        </p>
        <p className="sr-only" data-testid="auth-profiles-cold-start-honesty">
          {STRANGER_FIRST_IMPRESSION_WAVE10_COLD_START_HONESTY}
        </p>
        <p
          className="sr-only"
          data-lab-soak-panel="true"
          data-testid="auth-profiles-cold-start-honesty-lab"
        >
          Profiles cold-start when Show on startup and multiple profiles · multi-profile Pass not claimed
        </p>
      </header>
      <form className="auth-form" onSubmit={(event) => void onUnlock(event)}>
        <div className="auth-field">
          <Label htmlFor="auth-unlock-passphrase" data-testid="auth-unlock-passphrase-label">
            {t("auth.unlock.passphrase")}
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
        <div className="auth-actions auth-actions--primary">
          <Button
            type="submit"
            data-testid="auth-unlock-submit"
            disabled={session.phase === "unlocking" || passphrase.length === 0}
          >
            {session.phase === "unlocking" ? t("auth.unlock.busy") : t("auth.unlock.submit")}
          </Button>
        </div>
      </form>
      <div className="auth-actions auth-actions--secondary">
        <Button
          type="button"
          variant="outline"
          data-testid="auth-unlock-profiles"
          onClick={() => setUnlockProfilesPickerOpen(true)}
        >
          Profiles
        </Button>
        <Button
          type="button"
          variant="ghost"
          data-testid="auth-switch-create"
          onClick={() => setMode("create")}
        >
          {t("auth.unlock.switchCreate")}
        </Button>
      </div>
      <ProfilesPickerDoor
        open={unlockProfilesPickerOpen}
        ports={profilesStorePorts}
        activeProfileId={profileId}
        onClose={() => setUnlockProfilesPickerOpen(false)}
        onAdvanced={() => {
          setUnlockProfilesPickerOpen(false);
          dispatchRemasterOpenProfilesManage();
        }}
      />
      <p className="meta" data-testid="auth-unlock-meta">{t("auth.meta")}</p>
      <p
        className="sr-only"
        data-lab-soak-panel="true"
        data-testid="auth-unlock-meta-lab"
      >
        {REMASTER_AUTH_META}
      </p>
    </section>
  );
}
