/**
 * K68/K69 — native ProfilesStore via Tauri shell cmds (full SHELL_PROFILE_COMMANDS).
 * Soft L3 invent / multi-profile Pass / TitleBar switcher / Tor Verified not claimed.
 */

import { resolveTauriInvoke } from "../shell/window-tauri";
import type {
  ProfilesStoreIsolationSnapshot,
  ProfilesStoreLaunchMode,
  ProfilesStorePorts,
  ProfilesStoreProfileRow,
  ProfilesStoreWindowBinding,
} from "./profiles-store-ports";

export const PROFILES_LIST_CMD = "desktop_list_profiles" as const;
export const PROFILES_ISOLATION_SNAPSHOT_CMD =
  "desktop_get_profile_isolation_snapshot" as const;
export const PROFILES_BIND_WINDOW_CMD = "desktop_bind_window_profile" as const;
export const PROFILES_CREATE_CMD = "desktop_create_profile" as const;
export const PROFILES_RENAME_CMD = "desktop_rename_profile" as const;
export const PROFILES_REMOVE_CMD = "desktop_remove_profile" as const;
export const PROFILES_OPEN_WINDOW_CMD = "desktop_open_profile_window" as const;

type TauriInvoke = <T>(cmd: string, args?: Record<string, unknown>) => Promise<T>;

type ProfileWire = Readonly<{
  profileId?: unknown;
  profile_id?: unknown;
  label?: unknown;
  createdAtUnixMs?: unknown;
  created_at_unix_ms?: unknown;
  lastUsedAtUnixMs?: unknown;
  last_used_at_unix_ms?: unknown;
}>;

type BindingWire = Readonly<{
  windowLabel?: unknown;
  window_label?: unknown;
  profileId?: unknown;
  profile_id?: unknown;
  profileLabel?: unknown;
  profile_label?: unknown;
  launchMode?: unknown;
  launch_mode?: unknown;
}>;

type SnapshotWire = Readonly<{
  currentWindow?: BindingWire;
  current_window?: BindingWire;
  profiles?: unknown;
  windowBindings?: unknown;
  window_bindings?: unknown;
}>;

const mapLaunchMode = (value: unknown): ProfilesStoreLaunchMode => (
  value === "new_window" ? "new_window" : "existing"
);

const mapProfile = (row: ProfileWire): ProfilesStoreProfileRow | null => {
  const idRaw = row.profileId ?? row.profile_id;
  const profileId = typeof idRaw === "string" ? idRaw.trim() : "";
  if (!profileId) {
    return null;
  }
  const labelRaw = row.label;
  const label = typeof labelRaw === "string" && labelRaw.trim()
    ? labelRaw.trim()
    : profileId;
  const createdRaw = row.createdAtUnixMs ?? row.created_at_unix_ms;
  const lastUsedRaw = row.lastUsedAtUnixMs ?? row.last_used_at_unix_ms;
  return {
    profileId,
    label,
    ...(typeof createdRaw === "number" ? { createdAtUnixMs: createdRaw } : {}),
    ...(typeof lastUsedRaw === "number" ? { lastUsedAtUnixMs: lastUsedRaw } : {}),
  };
};

const mapBinding = (row: BindingWire | undefined): ProfilesStoreWindowBinding => {
  const windowRaw = row?.windowLabel ?? row?.window_label;
  const profileRaw = row?.profileId ?? row?.profile_id;
  const labelRaw = row?.profileLabel ?? row?.profile_label;
  const profileId = typeof profileRaw === "string" && profileRaw.trim()
    ? profileRaw.trim()
    : "default";
  return {
    windowLabel: typeof windowRaw === "string" && windowRaw.trim()
      ? windowRaw.trim()
      : "main",
    profileId,
    profileLabel: typeof labelRaw === "string" && labelRaw.trim()
      ? labelRaw.trim()
      : profileId,
    launchMode: mapLaunchMode(row?.launchMode ?? row?.launch_mode),
  };
};

const mapSnapshot = (wire: SnapshotWire): ProfilesStoreIsolationSnapshot => {
  const profilesRaw = Array.isArray(wire.profiles) ? wire.profiles : [];
  const bindingsRaw = Array.isArray(wire.windowBindings)
    ? wire.windowBindings
    : Array.isArray(wire.window_bindings)
      ? wire.window_bindings
      : [];
  return {
    currentWindow: mapBinding(wire.currentWindow ?? wire.current_window),
    profiles: profilesRaw
      .map((row) => mapProfile(row as ProfileWire))
      .filter((row): row is ProfilesStoreProfileRow => row !== null),
    windowBindings: bindingsRaw.map((row) => mapBinding(row as BindingWire)),
  };
};

export const createNativeProfilesStorePorts = (params: Readonly<{
  /** Inject Tauri invoke; omit to use resolveTauriInvoke(). */
  invoke?: TauriInvoke | null;
}> = {}): ProfilesStorePorts => {
  const resolveInvoke = (): TauriInvoke => {
    if (params.invoke === null) {
      throw new Error("ProfilesStore Tauri invoke unavailable");
    }
    if (params.invoke !== undefined) {
      return params.invoke;
    }
    const invoke = resolveTauriInvoke();
    if (!invoke) {
      throw new Error("ProfilesStore Tauri invoke unavailable");
    }
    return invoke;
  };

  return {
    listProfiles: async () => {
      const invoke = resolveInvoke();
      const rows = await invoke<unknown>(PROFILES_LIST_CMD);
      const list = Array.isArray(rows) ? rows : [];
      return list
        .map((row) => mapProfile(row as ProfileWire))
        .filter((row): row is ProfilesStoreProfileRow => row !== null);
    },

    getIsolationSnapshot: async () => {
      const invoke = resolveInvoke();
      const wire = await invoke<SnapshotWire>(PROFILES_ISOLATION_SNAPSHOT_CMD);
      return mapSnapshot(wire ?? {});
    },

    bindWindowProfile: async (profileId) => {
      const trimmed = profileId.trim();
      if (!trimmed) {
        throw new Error("profile_id_required");
      }
      const invoke = resolveInvoke();
      const wire = await invoke<SnapshotWire>(PROFILES_BIND_WINDOW_CMD, {
        profileId: trimmed,
      });
      return mapSnapshot(wire ?? {});
    },

    createProfile: async (label) => {
      const trimmed = label.trim();
      if (!trimmed) {
        throw new Error("label_required");
      }
      const invoke = resolveInvoke();
      const wire = await invoke<SnapshotWire>(PROFILES_CREATE_CMD, {
        label: trimmed,
      });
      return mapSnapshot(wire ?? {});
    },

    renameProfile: async (profileId, label) => {
      const id = profileId.trim();
      const trimmedLabel = label.trim();
      if (!id) {
        throw new Error("profile_id_required");
      }
      if (!trimmedLabel) {
        throw new Error("label_required");
      }
      const invoke = resolveInvoke();
      const wire = await invoke<SnapshotWire>(PROFILES_RENAME_CMD, {
        profileId: id,
        label: trimmedLabel,
      });
      return mapSnapshot(wire ?? {});
    },

    removeProfile: async (profileId) => {
      const trimmed = profileId.trim();
      if (!trimmed) {
        throw new Error("profile_id_required");
      }
      const invoke = resolveInvoke();
      const wire = await invoke<SnapshotWire>(PROFILES_REMOVE_CMD, {
        profileId: trimmed,
      });
      return mapSnapshot(wire ?? {});
    },

    openProfileWindow: async (profileId) => {
      const trimmed = profileId.trim();
      if (!trimmed) {
        throw new Error("profile_id_required");
      }
      const invoke = resolveInvoke();
      const OPEN_PROFILE_WINDOW_TIMEOUT_MS = 20_000;
      await Promise.race([
        invoke<void>(PROFILES_OPEN_WINDOW_CMD, { profileId: trimmed }),
        new Promise<never>((_, reject) => {
          const timer = globalThis.setTimeout(() => {
            reject(new Error("open_profile_window_timeout"));
          }, OPEN_PROFILE_WINDOW_TIMEOUT_MS);
          void timer;
        }),
      ]);
    },
  };
};
