/**
 * PFW1 — Chrome-like multi-profile picker face.
 * Ports: ProfilesStorePorts · ≠ multi-profile Pass · ≠ MainShell dump.
 * Seamless stage (no floating modal card) · dismiss via Close.
 */

import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { Input } from "@dweb/ui-kit/input";
import { Button } from "@dweb/ui-kit/button";
import { ProfilesPickerSurface } from "../donor/ProfilesPickerSurface";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import {
  PRODUCT_FACES_WAVE1_STAMP,
  readProfilesPickerShowOnStartup,
  writeProfilesPickerShowOnStartup,
} from "../product-faces-wave1";
import {
  readViteSettingsResidue,
  VITE_SETTINGS_RESIDUE_CHANGED_EVENT,
} from "../settings/vite-settings-residue";
import {
  mirrorProfilesFaceChrome,
  PROFILES_FACE_CHROME_CHANGED_EVENT,
} from "./profiles-face-chrome";
import {
  resolveProfilesPickerFace,
  resolveProfilesPickerFaceAsync,
} from "./profiles-picker-face";
import type {
  ProfilesStorePorts,
  ProfilesStoreProfileRow,
} from "./profiles-store-ports";
import type { ProfilesPickerCard } from "../donor/ProfilesPickerSurface";

export type ProfilesPickerDoorProps = Readonly<{
  activeProfileId: string;
  ports: ProfilesStorePorts;
  open: boolean;
  onClose: () => void;
  onAdvanced: () => void;
}>;

export function ProfilesPickerDoor(props: ProfilesPickerDoorProps) {
  const [rows, setRows] = useState<ReadonlyArray<ProfilesStoreProfileRow>>([]);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showOnStartup, setShowOnStartup] = useState(() => (
    readProfilesPickerShowOnStartup()
  ));
  const [creating, setCreating] = useState(false);
  const [createLabel, setCreateLabel] = useState("");
  /** Bump when Settings identity / shared face chrome changes. */
  const [faceEpoch, setFaceEpoch] = useState(0);
  const [asyncFaces, setAsyncFaces] = useState<Readonly<Record<string, ProfilesPickerCard>>>(
    {},
  );

  const refresh = async (): Promise<void> => {
    const snapshot = await props.ports.getIsolationSnapshot();
    setRows(snapshot.profiles);
  };

  useEffect(() => {
    if (!props.open) {
      return;
    }
    let cancelled = false;
    void (async () => {
      try {
        await refresh();
        if (!cancelled) {
          setError(null);
        }
      } catch (err) {
        if (!cancelled) {
          setRows([]);
          setError(err instanceof Error ? err.message : String(err));
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [props.open, props.ports, props.activeProfileId]);

  useEffect(() => {
    if (!props.open || typeof window === "undefined") {
      return;
    }
    const onFace = (): void => {
      setFaceEpoch((n) => n + 1);
    };
    window.addEventListener(VITE_SETTINGS_RESIDUE_CHANGED_EVENT, onFace);
    window.addEventListener(PROFILES_FACE_CHROME_CHANGED_EVENT, onFace);
    return () => {
      window.removeEventListener(VITE_SETTINGS_RESIDUE_CHANGED_EVENT, onFace);
      window.removeEventListener(PROFILES_FACE_CHROME_CHANGED_EVENT, onFace);
    };
  }, [props.open]);

  /** Publish this window's face into shared chrome so peer windows can see it. */
  useEffect(() => {
    if (!props.open) {
      return;
    }
    const residue = readViteSettingsResidue(props.activeProfileId);
    void mirrorProfilesFaceChrome({
      profileId: props.activeProfileId,
      displayName: residue.displayName,
      username: residue.username,
      avatarUrl: residue.avatarUrl,
    });
  }, [props.open, props.activeProfileId]);

  const syncCards = useMemo(() => (
    rows.map((row) => {
      const face = resolveProfilesPickerFace(row.profileId, row.label);
      const isActive = row.profileId === props.activeProfileId.trim();
      return {
        profileId: row.profileId,
        label: face.label,
        avatarUrl: face.avatarUrl,
        isActive,
        subtitle: isActive ? "This window" : "Sign in here",
      } satisfies ProfilesPickerCard;
    })
  ), [rows, props.activeProfileId, faceEpoch]);

  useEffect(() => {
    if (!props.open || rows.length === 0) {
      setAsyncFaces({});
      return;
    }
    let cancelled = false;
    void (async () => {
      const entries = await Promise.all(rows.map(async (row) => {
        const face = await resolveProfilesPickerFaceAsync(row.profileId, row.label);
        const isActive = row.profileId === props.activeProfileId.trim();
        return [
          row.profileId,
          {
            profileId: row.profileId,
            label: face.label,
            avatarUrl: face.avatarUrl,
            isActive,
            subtitle: isActive ? "This window" : "Sign in here",
          } satisfies ProfilesPickerCard,
        ] as const;
      }));
      if (!cancelled) {
        setAsyncFaces(Object.fromEntries(entries));
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [props.open, rows, props.activeProfileId, faceEpoch]);

  const cards = useMemo(() => (
    syncCards.map((card) => asyncFaces[card.profileId] ?? card)
  ), [syncCards, asyncFaces]);

  if (!props.open) {
    return null;
  }

  const run = async (
    action: () => Promise<void>,
    ok: string,
    options?: Readonly<{ closeOnSuccess?: boolean }>,
  ): Promise<void> => {
    setBusy(true);
    setError(null);
    try {
      await action();
      await refresh();
      setStatus(`${ok} · multi-profile Pass not claimed`);
      if (options?.closeOnSuccess) {
        props.onClose();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
      setStatus(null);
    } finally {
      setBusy(false);
    }
  };

  const overlay = (
    <div
      className={`profiles-picker-overlay profiles-picker-overlay--seamless profiles-picker-overlay--${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-testid="profiles-picker-door"
      data-product-faces={PRODUCT_FACES_WAVE1_STAMP}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-obscur-visual={PRE_BETA8_VISUAL_PORT_STAMP}
      role="dialog"
      aria-modal="true"
      aria-labelledby="profiles-picker-title"
    >
      <div
        className={`profiles-picker-overlay-panel profiles-picker--pfw1 profiles-picker-overlay-panel--${PRE_BETA8_VISUAL_PORT_STAMP}`}
        data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      >
        <ProfilesPickerSurface
          cards={cards}
          busy={busy}
          showOnStartup={showOnStartup}
          onShowOnStartupChange={(value) => {
            setShowOnStartup(value);
            writeProfilesPickerShowOnStartup(value);
          }}
          onOpenCard={(profileId) => {
            void run(async () => {
              await props.ports.openProfileWindow(profileId);
            }, "Opening profile window", { closeOnSuccess: true });
          }}
          onUseInThisWindow={(profileId) => {
            void run(async () => {
              await props.ports.bindWindowProfile(profileId);
            }, "Bound this window to profile", { closeOnSuccess: true });
          }}
          onRemove={(profileId) => {
            void run(async () => {
              await props.ports.removeProfile(profileId);
            }, "Profile removed");
          }}
          onAdd={() => setCreating(true)}
          onAdvanced={() => {
            props.onClose();
            props.onAdvanced();
          }}
          status={(
            <>
              {error ? (
                <p className="muted" role="alert" data-testid="profiles-picker-error">
                  {error}
                </p>
              ) : null}
              {status ? (
                <p className="muted" data-testid="profiles-picker-status">
                  {status}
                </p>
              ) : null}
            </>
          )}
        />

        {creating ? (
          <div className="profiles-picker-create-inline" data-testid="profiles-picker-create-inline">
            <Input
              data-testid="profiles-picker-create-input"
              value={createLabel}
              disabled={busy}
              placeholder="New profile label"
              onChange={(event) => setCreateLabel(event.target.value)}
            />
            <Button
              type="button"
              disabled={busy || !createLabel.trim()}
              data-testid="profiles-picker-create-submit"
              onClick={() => {
                void run(async () => {
                  await props.ports.createProfile(createLabel);
                  setCreateLabel("");
                  setCreating(false);
                }, "Profile created");
              }}
            >
              Create
            </Button>
            <Button
              type="button"
              variant="ghost"
              data-testid="profiles-picker-create-cancel"
              onClick={() => setCreating(false)}
            >
              Cancel
            </Button>
          </div>
        ) : null}

        <div className="profiles-picker-dismiss-row">
          <Button
            type="button"
            variant="outline"
            className="profiles-picker-dismiss"
            data-testid="profiles-picker-dismiss"
            onClick={props.onClose}
          >
            Close
          </Button>
        </div>
      </div>
    </div>
  );

  // Escape auth-door / titlebar transform containing blocks so fixed covers the viewport.
  if (typeof document === "undefined") {
    return overlay;
  }
  return createPortal(overlay, document.body);
}
