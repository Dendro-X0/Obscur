/**
 * Cut 14.1 — Vite Settings residue (Continuity T2 slots).
 * Local only · ≠ Soft L3 invent · ≠ Continuity Pass · ≠ live mesh.
 * @see specs/backend/cut14-vite-settings-narrow-design-2026-11-10.md
 */

import type { ContinuityM1RelayEntry } from "../continuity/continuity-m1-snapshot";

export const VITE_SETTINGS_RESIDUE_STORAGE_PREFIX = "obscur.vite.settings.v1";

/** R10 — shell listens so compact UI applies without remount. */
export const VITE_SETTINGS_RESIDUE_CHANGED_EVENT = "obscur:vite-settings-residue-changed";

export type ViteSettingsResidue = Readonly<{
  /** Window chrome label (TitleBar / profiles). Local only. */
  displayName: string;
  /** Optional handle for this hard profile. Local only · ≠ kind-0 / relay publish Pass. */
  username: string;
  /** Local avatar data URL (file pick). Local only · ≠ relay upload Pass. */
  avatarUrl: string;
  /**
   * Optional local bio / description for this hard profile.
   * Local only · ≠ kind-0 about · ≠ relay publish Pass.
   */
  description: string;
  /** Short human friend code (OBSCUR-XXXXXX). Local only · ≠ OB2 · ≠ relay publish Pass. */
  friendCode: string;
  /**
   * AS1 — Plane A bind: hard-profile face ↔ durable identity pubkey.
   * Empty when no identity yet · ≠ invent contacts · ≠ Continuity Pass.
   */
  boundIdentityPublicKeyHex: string;
  relayList: ReadonlyArray<ContinuityM1RelayEntry>;
  privacySettings: Readonly<Record<string, unknown>>;
  uiSettings: Readonly<Record<string, unknown>>;
}>;

/** Soft cap for Identity description (device chrome · ≠ invent Soft L3). */
export const VITE_SETTINGS_DESCRIPTION_MAX_CHARS = 280;

export const isViteSettingsCompactUi = (
  residue: ViteSettingsResidue | null | undefined,
): boolean => residue?.uiSettings.compact === true;

/** R11 — trimmed display name for shell chrome (empty → no label). */
export const viteSettingsDisplayName = (
  residue: ViteSettingsResidue | null | undefined,
): string => (residue?.displayName ?? "").trim();

export const EMPTY_VITE_SETTINGS_RESIDUE: ViteSettingsResidue = Object.freeze({
  displayName: "",
  username: "",
  avatarUrl: "",
  description: "",
  friendCode: "",
  boundIdentityPublicKeyHex: "",
  relayList: Object.freeze([]),
  privacySettings: Object.freeze({}),
  uiSettings: Object.freeze({}),
});

export const getViteSettingsResidueStorageKey = (profileId: string): string => (
  `${VITE_SETTINGS_RESIDUE_STORAGE_PREFIX}::${profileId}`
);

const isRecord = (value: unknown): value is Record<string, unknown> => (
  typeof value === "object" && value !== null && !Array.isArray(value)
);

const parseRelayEntry = (value: unknown): ContinuityM1RelayEntry | null => {
  if (!isRecord(value) || typeof value.url !== "string") {
    return null;
  }
  const url = value.url.trim();
  if (!url) {
    return null;
  }
  return {
    url,
    enabled: value.enabled !== false,
  };
};

export const parseViteSettingsResidue = (value: unknown): ViteSettingsResidue => {
  if (!isRecord(value)) {
    return EMPTY_VITE_SETTINGS_RESIDUE;
  }
  const relayList = Array.isArray(value.relayList)
    ? value.relayList.map(parseRelayEntry).filter((row): row is ContinuityM1RelayEntry => row !== null)
    : [];
  return {
    displayName: typeof value.displayName === "string" ? value.displayName : "",
    username: typeof value.username === "string" ? value.username : "",
    avatarUrl: typeof value.avatarUrl === "string" ? value.avatarUrl : "",
    description: typeof value.description === "string" ? value.description : "",
    friendCode: typeof value.friendCode === "string" ? value.friendCode : "",
    boundIdentityPublicKeyHex: typeof value.boundIdentityPublicKeyHex === "string"
      ? value.boundIdentityPublicKeyHex.trim().toLowerCase()
      : "",
    relayList,
    privacySettings: isRecord(value.privacySettings) ? { ...value.privacySettings } : {},
    uiSettings: isRecord(value.uiSettings) ? { ...value.uiSettings } : {},
  };
};

export const readViteSettingsResidue = (profileId: string): ViteSettingsResidue => {
  if (typeof window === "undefined") {
    return EMPTY_VITE_SETTINGS_RESIDUE;
  }
  const raw = window.localStorage.getItem(getViteSettingsResidueStorageKey(profileId));
  if (!raw) {
    return EMPTY_VITE_SETTINGS_RESIDUE;
  }
  try {
    return parseViteSettingsResidue(JSON.parse(raw));
  } catch {
    return EMPTY_VITE_SETTINGS_RESIDUE;
  }
};

export const writeViteSettingsResidue = (
  profileId: string,
  residue: ViteSettingsResidue,
): ViteSettingsResidue => {
  const next: ViteSettingsResidue = {
    displayName: (residue.displayName ?? "").trim(),
    username: (residue.username ?? "").trim(),
    avatarUrl: (residue.avatarUrl ?? "").trim(),
    description: (residue.description ?? "").trim().slice(0, VITE_SETTINGS_DESCRIPTION_MAX_CHARS),
    friendCode: (residue.friendCode ?? "").trim().toUpperCase(),
    boundIdentityPublicKeyHex: (residue.boundIdentityPublicKeyHex ?? "").trim().toLowerCase(),
    relayList: residue.relayList.map((row) => ({
      url: row.url.trim(),
      enabled: row.enabled !== false,
    })).filter((row) => row.url.length > 0),
    privacySettings: { ...residue.privacySettings },
    uiSettings: { ...residue.uiSettings },
  };
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(
        getViteSettingsResidueStorageKey(profileId),
        JSON.stringify(next),
      );
    } catch (error) {
      // Large data-URL avatars can exceed WebView localStorage — callers must toast.
      const name = error && typeof error === "object" && "name" in error
        ? String((error as { name?: unknown }).name ?? "")
        : "";
      const code = error && typeof error === "object" && "code" in error
        ? Number((error as { code?: unknown }).code)
        : NaN;
      if (name === "QuotaExceededError" || name === "NS_ERROR_DOM_QUOTA_REACHED" || code === 22) {
        const quotaError = new Error("VITE_SETTINGS_QUOTA_EXCEEDED");
        quotaError.name = "QuotaExceededError";
        throw quotaError;
      }
      throw error;
    }
    if (typeof window.dispatchEvent === "function") {
      window.dispatchEvent(new CustomEvent(VITE_SETTINGS_RESIDUE_CHANGED_EVENT, {
        detail: { profileId },
      }));
    }
  }
  return next;
};

export const upsertViteSettingsRelay = (
  profileId: string,
  entry: ContinuityM1RelayEntry,
): ViteSettingsResidue => {
  const current = readViteSettingsResidue(profileId);
  const url = entry.url.trim();
  const without = current.relayList.filter((row) => row.url !== url);
  return writeViteSettingsResidue(profileId, {
    ...current,
    relayList: [...without, { url, enabled: entry.enabled !== false }],
  });
};

export const removeViteSettingsRelay = (
  profileId: string,
  url: string,
): ViteSettingsResidue => {
  const current = readViteSettingsResidue(profileId);
  return writeViteSettingsResidue(profileId, {
    ...current,
    relayList: current.relayList.filter((row) => row.url !== url.trim()),
  });
};

/** R11 — flip local relay enabled flag (≠ live mesh). */
export const setViteSettingsRelayEnabled = (
  profileId: string,
  url: string,
  enabled: boolean,
): ViteSettingsResidue => {
  const current = readViteSettingsResidue(profileId);
  const target = url.trim();
  const nextList = current.relayList.map((row) => (
    row.url === target ? { ...row, enabled } : row
  ));
  return writeViteSettingsResidue(profileId, {
    ...current,
    relayList: nextList,
  });
};
