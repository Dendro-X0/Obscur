/**
 * Shared profile face chrome — picker can show other hard-profile names/avatars
 * despite WebView localStorage isolation.
 *
 * Sources (first hit wins at read):
 * 1. Per-profile Settings residue in this WebView (current profile)
 * 2. Shared localStorage face index (lab / same-origin)
 * 3. AppData `profiles/{id}/face.chrome.json` (Tauri cross-window)
 *
 * ≠ Soft L3 invent · ≠ multi-profile Pass · ≠ Continuity invent.
 */

import {
  createTauriAppDataFs,
  type AppDataFsPort,
} from "../quarantine/appdata-fs";

export const PROFILES_FACE_CHROME_STAMP = "pfc1" as const;
export const PROFILES_FACE_INDEX_STORAGE_KEY = "obscur.remaster.profiles.face.v1" as const;
export const PROFILES_FACE_CHROME_CHANGED_EVENT = "obscur:profiles-face-chrome-changed" as const;

export type ProfilesFaceChrome = Readonly<{
  profileId: string;
  displayName: string;
  username: string;
  avatarUrl: string;
  updatedAtUnixMs: number;
}>;

const isRecord = (value: unknown): value is Record<string, unknown> => (
  typeof value === "object" && value !== null && !Array.isArray(value)
);

export const profilesFaceChromeRelativePath = (profileId: string): string => {
  const id = profileId.trim() || "default";
  return `profiles/${id}/face.chrome.json`;
};

export const parseProfilesFaceChrome = (
  profileId: string,
  value: unknown,
): ProfilesFaceChrome | null => {
  if (!isRecord(value)) {
    return null;
  }
  const displayName = typeof value.displayName === "string" ? value.displayName.trim() : "";
  const username = typeof value.username === "string" ? value.username.trim() : "";
  const avatarUrl = typeof value.avatarUrl === "string" ? value.avatarUrl.trim() : "";
  if (!displayName && !username && !avatarUrl) {
    return null;
  }
  return {
    profileId: profileId.trim() || "default",
    displayName,
    username,
    avatarUrl,
    updatedAtUnixMs: typeof value.updatedAtUnixMs === "number" && Number.isFinite(value.updatedAtUnixMs)
      ? value.updatedAtUnixMs
      : Date.now(),
  };
};

const readFaceIndexRaw = (): Record<string, unknown> => {
  if (typeof window === "undefined") {
    return {};
  }
  try {
    const raw = window.localStorage.getItem(PROFILES_FACE_INDEX_STORAGE_KEY);
    if (!raw) {
      return {};
    }
    const parsed = JSON.parse(raw) as unknown;
    return isRecord(parsed) ? parsed : {};
  } catch {
    return {};
  }
};

export const readProfilesFaceChromeFromIndex = (
  profileId: string,
): ProfilesFaceChrome | null => {
  const id = profileId.trim();
  if (!id) {
    return null;
  }
  return parseProfilesFaceChrome(id, readFaceIndexRaw()[id]);
};

const writeFaceIndexEntry = (face: ProfilesFaceChrome): boolean => {
  if (typeof window === "undefined") {
    return false;
  }
  const prior = readProfilesFaceChromeFromIndex(face.profileId);
  if (
    prior
    && prior.displayName === face.displayName
    && prior.username === face.username
    && prior.avatarUrl === face.avatarUrl
  ) {
    return false;
  }
  const next = {
    ...readFaceIndexRaw(),
    [face.profileId]: {
      displayName: face.displayName,
      username: face.username,
      avatarUrl: face.avatarUrl,
      updatedAtUnixMs: face.updatedAtUnixMs,
    },
  };
  try {
    window.localStorage.setItem(PROFILES_FACE_INDEX_STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new CustomEvent(PROFILES_FACE_CHROME_CHANGED_EVENT, {
      detail: { profileId: face.profileId },
    }));
    return true;
  } catch {
    // Quota / private mode — AppData mirror may still succeed.
    return false;
  }
};

export const mirrorProfilesFaceChrome = async (
  params: Readonly<{
    profileId: string;
    displayName: string;
    username: string;
    avatarUrl: string;
    fs?: AppDataFsPort;
  }>,
): Promise<ProfilesFaceChrome | null> => {
  const profileId = params.profileId.trim() || "default";
  const face: ProfilesFaceChrome = {
    profileId,
    displayName: params.displayName.trim(),
    username: params.username.trim(),
    avatarUrl: params.avatarUrl.trim(),
    updatedAtUnixMs: Date.now(),
  };
  if (!face.displayName && !face.username && !face.avatarUrl) {
    return null;
  }
  writeFaceIndexEntry(face);

  const fs = params.fs ?? createTauriAppDataFs();
  if (fs.isSupported()) {
    const path = profilesFaceChromeRelativePath(profileId);
    const parent = path.includes("/") ? path.slice(0, path.lastIndexOf("/")) : "";
    if (parent) {
      await fs.ensureDirectory(parent);
    }
    await fs.writeText(path, JSON.stringify({
      displayName: face.displayName,
      username: face.username,
      avatarUrl: face.avatarUrl,
      updatedAtUnixMs: face.updatedAtUnixMs,
      stamp: PROFILES_FACE_CHROME_STAMP,
    }));
  }
  return face;
};

export const readProfilesFaceChromeFromAppData = async (
  profileId: string,
  fs: AppDataFsPort = createTauriAppDataFs(),
): Promise<ProfilesFaceChrome | null> => {
  const id = profileId.trim();
  if (!id || !fs.isSupported()) {
    return null;
  }
  const raw = await fs.readText(profilesFaceChromeRelativePath(id));
  if (!raw) {
    return null;
  }
  try {
    return parseProfilesFaceChrome(id, JSON.parse(raw) as unknown);
  } catch {
    return null;
  }
};

export const loadProfilesFaceChrome = async (
  profileId: string,
  fs: AppDataFsPort = createTauriAppDataFs(),
): Promise<ProfilesFaceChrome | null> => (
  readProfilesFaceChromeFromIndex(profileId)
    ?? await readProfilesFaceChromeFromAppData(profileId, fs)
);

/**
 * Drop face chrome for a hard profile (index + AppData mirror).
 * Used on identity recreate so a new key does not inherit prior name/avatar.
 * ≠ Soft L3 invent · ≠ Continuity Pass.
 */
export const clearProfilesFaceChrome = async (
  params: Readonly<{
    profileId: string;
    fs?: AppDataFsPort;
  }>,
): Promise<boolean> => {
  const profileId = params.profileId.trim() || "default";
  let cleared = false;
  if (typeof window !== "undefined") {
    try {
      const next = { ...readFaceIndexRaw() };
      if (Object.prototype.hasOwnProperty.call(next, profileId)) {
        delete next[profileId];
        window.localStorage.setItem(PROFILES_FACE_INDEX_STORAGE_KEY, JSON.stringify(next));
        window.dispatchEvent(new CustomEvent(PROFILES_FACE_CHROME_CHANGED_EVENT, {
          detail: { profileId, cleared: true },
        }));
        cleared = true;
      }
    } catch {
      // best-effort
    }
  }
  const fs = params.fs ?? createTauriAppDataFs();
  if (fs.isSupported()) {
    try {
      const path = profilesFaceChromeRelativePath(profileId);
      if (await fs.removeRelative(path)) {
        cleared = true;
      }
    } catch {
      // best-effort
    }
  }
  return cleared;
};
