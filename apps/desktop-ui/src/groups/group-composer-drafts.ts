/**
 * R59 / F3a — device-local per-room GroupsDoor composer drafts.
 * Policy pin: `libobscur::local_residue` (Groups prefix · profile scope · normalize/clear).
 * Remaster owns localStorage IO only (L-OS-GLUE-OK) · ≠ Soft L3 invent · ≠ multiparty sync Pass.
 */

/** Must match `libobscur::local_residue::GROUP_COMPOSER_DRAFTS_STORAGE_PREFIX`. */
export const GROUP_COMPOSER_DRAFTS_STORAGE_PREFIX = "obscur.vite.group-composer-drafts.v1";

export const getGroupComposerDraftsStorageKey = (profileId: string): string => (
  `${GROUP_COMPOSER_DRAFTS_STORAGE_PREFIX}::${profileId.trim() || "default"}`
);

type DraftMap = Record<string, string>;

const readStore = (profileId: string): DraftMap => {
  if (typeof window === "undefined" || !window.localStorage) {
    return {};
  }
  try {
    const raw = window.localStorage.getItem(getGroupComposerDraftsStorageKey(profileId));
    if (!raw) {
      return {};
    }
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return {};
    }
    const out: DraftMap = {};
    for (const [key, value] of Object.entries(parsed as Record<string, unknown>)) {
      const groupId = key.trim();
      const text = typeof value === "string" ? value : "";
      if (groupId && text.trim()) {
        out[groupId] = text;
      }
    }
    return out;
  } catch {
    return {};
  }
};

const writeStore = (profileId: string, store: DraftMap): void => {
  if (typeof window === "undefined" || !window.localStorage) {
    return;
  }
  try {
    window.localStorage.setItem(
      getGroupComposerDraftsStorageKey(profileId),
      JSON.stringify(store),
    );
  } catch {
    // Best-effort local residue only.
  }
};

export const readGroupComposerDraft = (
  profileId: string,
  groupId: string,
): string => {
  const id = groupId.trim();
  if (!id) {
    return "";
  }
  return readStore(profileId)[id] ?? "";
};

export const writeGroupComposerDraft = (
  profileId: string,
  groupId: string,
  text: string,
): void => {
  const id = groupId.trim();
  if (!id) {
    return;
  }
  const store = readStore(profileId);
  if (!text.trim()) {
    delete store[id];
  } else {
    store[id] = text;
  }
  writeStore(profileId, store);
};

export const clearGroupComposerDraft = (
  profileId: string,
  groupId: string,
): void => {
  writeGroupComposerDraft(profileId, groupId, "");
};

/** R107 — list room ids that have a non-empty local draft. */
export const listGroupComposerDraftIds = (profileId: string): ReadonlyArray<string> => (
  Object.keys(readStore(profileId))
);

/** R134 — clear all local Groups composer drafts for a profile. */
export const clearAllGroupComposerDrafts = (
  profileId: string,
): ReadonlyArray<string> => {
  writeStore(profileId, {});
  return [];
};
