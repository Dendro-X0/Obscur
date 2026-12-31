/**
 * PD1 — lab ProfilesStorePorts (remaster localStorage residue).
 * Browser cannot open a second native window · openProfileWindow refuses honestly.
 * ≠ multi-profile Pass · ≠ Soft L3 invent · ≠ Tor Verified · ≠ PWA ProfileRegistry dump.
 */

import { REMASTER_PROFILES_LIST_KEY } from "./lab-profiles-list-ports";
import type {
  ProfilesStoreIsolationSnapshot,
  ProfilesStorePorts,
  ProfilesStoreProfileRow,
  ProfilesStoreWindowBinding,
} from "./profiles-store-ports";

export const REMASTER_PROFILES_STORE_KEY = "obscur.remaster.profiles.store.v1";

type RemasterProfilesStoreResidue = Readonly<{
  version: 1;
  currentWindow: ProfilesStoreWindowBinding;
  profiles: ReadonlyArray<ProfilesStoreProfileRow>;
  windowBindings: ReadonlyArray<ProfilesStoreWindowBinding>;
}>;

/** Node / vitest fallback when `window` is absent. */
const memoryByActive = new Map<string, RemasterProfilesStoreResidue>();

const nowMs = (): number => Date.now();

const defaultBinding = (profileId: string, label?: string): ProfilesStoreWindowBinding => ({
  windowLabel: "main",
  profileId,
  profileLabel: (label ?? "").trim() || profileId,
  launchMode: "existing",
});

const safeProfileId = (label: string): string => {
  const normalized = label.trim().toLowerCase().replace(/[^a-z0-9_-]/g, "-");
  return normalized || `profile-${nowMs()}`;
};

const buildFallback = (activeId: string, activeLabel?: string): RemasterProfilesStoreResidue => ({
  version: 1,
  currentWindow: defaultBinding(activeId, activeLabel),
  profiles: [{
    profileId: activeId,
    label: (activeLabel ?? "").trim() || activeId,
    createdAtUnixMs: nowMs(),
    lastUsedAtUnixMs: nowMs(),
  }],
  windowBindings: [defaultBinding(activeId, activeLabel)],
});

const readStore = (activeProfileId: string, activeLabel?: string): RemasterProfilesStoreResidue => {
  const activeId = activeProfileId.trim() || "lab";
  const fallback = memoryByActive.get(activeId) ?? buildFallback(activeId, activeLabel);
  if (typeof window === "undefined") {
    return fallback;
  }
  try {
    const raw = window.localStorage.getItem(REMASTER_PROFILES_STORE_KEY);
    if (!raw) {
      return fallback;
    }
    const parsed = JSON.parse(raw) as RemasterProfilesStoreResidue;
    if (!parsed || parsed.version !== 1 || !Array.isArray(parsed.profiles)) {
      return fallback;
    }
    const profiles = parsed.profiles.filter((row) => (
      typeof row?.profileId === "string" && row.profileId.trim().length > 0
    ));
    if (profiles.length === 0) {
      return fallback;
    }
    if (!profiles.some((row) => row.profileId === activeId)) {
      profiles.unshift({
        profileId: activeId,
        label: (activeLabel ?? "").trim() || activeId,
        createdAtUnixMs: nowMs(),
        lastUsedAtUnixMs: nowMs(),
      });
    }
    return {
      version: 1,
      currentWindow: parsed.currentWindow?.profileId
        ? parsed.currentWindow
        : defaultBinding(activeId, activeLabel),
      profiles,
      windowBindings: Array.isArray(parsed.windowBindings) && parsed.windowBindings.length > 0
        ? parsed.windowBindings
        : [defaultBinding(activeId, activeLabel)],
    };
  } catch {
    return fallback;
  }
};

const writeStore = (
  activeId: string,
  residue: RemasterProfilesStoreResidue,
): void => {
  memoryByActive.set(activeId, residue);
  if (typeof window === "undefined") {
    return;
  }
  try {
    window.localStorage.setItem(REMASTER_PROFILES_STORE_KEY, JSON.stringify(residue));
    // Keep honesty list residue in sync (read-only face).
    window.localStorage.setItem(
      REMASTER_PROFILES_LIST_KEY,
      JSON.stringify({
        version: 1,
        profiles: residue.profiles.map((row) => ({
          profileId: row.profileId,
          label: row.label,
        })),
      }),
    );
  } catch {
    // Best-effort only.
  }
};

/** Test helper — clear lab residue. */
export const resetLabProfilesStoreMemory = (): void => {
  memoryByActive.clear();
};

const snapshotOf = (residue: RemasterProfilesStoreResidue): ProfilesStoreIsolationSnapshot => ({
  currentWindow: residue.currentWindow,
  profiles: residue.profiles,
  windowBindings: residue.windowBindings,
});

export type CreateLabProfilesStorePortsParams = Readonly<{
  activeProfileId: string;
  activeLabel?: string;
}>;

export const createLabProfilesStorePorts = (
  params: CreateLabProfilesStorePortsParams,
): ProfilesStorePorts => {
  const activeId = () => params.activeProfileId.trim() || "lab";

  return {
    listProfiles: async () => readStore(activeId(), params.activeLabel).profiles,

    getIsolationSnapshot: async () => snapshotOf(readStore(activeId(), params.activeLabel)),

    bindWindowProfile: async (profileId) => {
      const id = profileId.trim();
      if (!id) {
        throw new Error("profile_id_required");
      }
      const residue = readStore(activeId(), params.activeLabel);
      const row = residue.profiles.find((p) => p.profileId === id);
      if (!row) {
        throw new Error("profile_not_found");
      }
      const next: RemasterProfilesStoreResidue = {
        ...residue,
        currentWindow: defaultBinding(id, row.label),
        profiles: residue.profiles.map((p) => (
          p.profileId === id ? { ...p, lastUsedAtUnixMs: nowMs() } : p
        )),
        windowBindings: [defaultBinding(id, row.label)],
      };
      writeStore(activeId(), next);
      return snapshotOf(next);
    },

    createProfile: async (label) => {
      const trimmed = label.trim();
      if (!trimmed) {
        throw new Error("label_required");
      }
      const residue = readStore(activeId(), params.activeLabel);
      let profileId = safeProfileId(trimmed);
      let suffix = 1;
      while (residue.profiles.some((p) => p.profileId === profileId)) {
        profileId = `${safeProfileId(trimmed)}-${suffix}`;
        suffix += 1;
      }
      const created: ProfilesStoreProfileRow = {
        profileId,
        label: trimmed,
        createdAtUnixMs: nowMs(),
        lastUsedAtUnixMs: nowMs(),
      };
      const next: RemasterProfilesStoreResidue = {
        ...residue,
        profiles: [...residue.profiles, created],
      };
      writeStore(activeId(), next);
      return snapshotOf(next);
    },

    renameProfile: async (profileId, label) => {
      const id = profileId.trim();
      const trimmed = label.trim();
      if (!id) {
        throw new Error("profile_id_required");
      }
      if (!trimmed) {
        throw new Error("label_required");
      }
      const residue = readStore(activeId(), params.activeLabel);
      if (!residue.profiles.some((p) => p.profileId === id)) {
        throw new Error("profile_not_found");
      }
      const next: RemasterProfilesStoreResidue = {
        ...residue,
        currentWindow: residue.currentWindow.profileId === id
          ? { ...residue.currentWindow, profileLabel: trimmed }
          : residue.currentWindow,
        profiles: residue.profiles.map((p) => (
          p.profileId === id ? { ...p, label: trimmed } : p
        )),
      };
      writeStore(activeId(), next);
      return snapshotOf(next);
    },

    removeProfile: async (profileId) => {
      const id = profileId.trim();
      if (!id) {
        throw new Error("profile_id_required");
      }
      // AI1 — only the default registry slot is permanent (native assert_can_remove_profile).
      // Active non-default windows may be removed after account delete.
      if (id === "default") {
        throw new Error("profile_remove_refused");
      }
      const residue = readStore(activeId(), params.activeLabel);
      const nextProfiles = residue.profiles.filter((p) => p.profileId !== id);
      if (nextProfiles.length === residue.profiles.length) {
        throw new Error("profile_not_found");
      }
      const next: RemasterProfilesStoreResidue = {
        ...residue,
        profiles: nextProfiles,
        currentWindow: residue.currentWindow.profileId === id
          ? defaultBinding(activeId(), params.activeLabel)
          : residue.currentWindow,
      };
      writeStore(activeId(), next);
      return snapshotOf(next);
    },

    openProfileWindow: async (profileId) => {
      const id = profileId.trim();
      if (!id) {
        throw new Error("profile_id_required");
      }
      const residue = readStore(activeId(), params.activeLabel);
      if (!residue.profiles.some((p) => p.profileId === id)) {
        throw new Error("profile_not_found");
      }
      throw new Error(
        "lab_open_window_unavailable · native desktop shell required · ≠ multi-profile Pass invent",
      );
    },
  };
};
