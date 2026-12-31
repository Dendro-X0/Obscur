/**
 * R56 / F3a — device-local per-conversation composer drafts.
 * Policy pin: `libobscur::local_residue` (DM prefix · profile scope · normalize/clear).
 * Remaster owns localStorage IO only (L-OS-GLUE-OK) · ≠ Soft L3 invent · ≠ draft sync Pass.
 */

/** Must match `libobscur::local_residue::DM_COMPOSER_DRAFTS_STORAGE_PREFIX`. */
export const COMPOSER_DRAFTS_STORAGE_PREFIX = "obscur.vite.composer-drafts.v1";

export const getComposerDraftsStorageKey = (profileId: string): string => (
  `${COMPOSER_DRAFTS_STORAGE_PREFIX}::${profileId.trim() || "default"}`
);

type DraftMap = Record<string, string>;

const readStore = (profileId: string): DraftMap => {
  if (typeof window === "undefined" || !window.localStorage) {
    return {};
  }
  try {
    const raw = window.localStorage.getItem(getComposerDraftsStorageKey(profileId));
    if (!raw) {
      return {};
    }
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return {};
    }
    const out: DraftMap = {};
    for (const [key, value] of Object.entries(parsed as Record<string, unknown>)) {
      const conversationId = key.trim().toLowerCase();
      const text = typeof value === "string" ? value : "";
      if (conversationId && text.trim()) {
        out[conversationId] = text;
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
      getComposerDraftsStorageKey(profileId),
      JSON.stringify(store),
    );
  } catch {
    // Best-effort local residue only.
  }
};

export const readComposerDraft = (
  profileId: string,
  conversationId: string,
): string => {
  const id = conversationId.trim().toLowerCase();
  if (!id) {
    return "";
  }
  return readStore(profileId)[id] ?? "";
};

export const writeComposerDraft = (
  profileId: string,
  conversationId: string,
  text: string,
): void => {
  const id = conversationId.trim().toLowerCase();
  if (!id) {
    return;
  }
  const store = readStore(profileId);
  const trimmed = text; // preserve in-progress whitespace until clear
  if (!trimmed.trim()) {
    delete store[id];
  } else {
    store[id] = trimmed;
  }
  writeStore(profileId, store);
};

export const clearComposerDraft = (
  profileId: string,
  conversationId: string,
): void => {
  writeComposerDraft(profileId, conversationId, "");
};

/** R106 — list conversation ids that have a non-empty local draft. */
export const listComposerDraftIds = (profileId: string): ReadonlyArray<string> => (
  Object.keys(readStore(profileId))
);

/** R133 — clear all local chats composer drafts for a profile. */
export const clearAllComposerDrafts = (
  profileId: string,
): ReadonlyArray<string> => {
  writeStore(profileId, {});
  return [];
};
