/**
 * R79 — device-local sticky notes per conversation / group scope.
 * Profile-scoped localStorage · ≠ Soft L3 invent · ≠ Continuity invent · ≠ multiparty sync Pass · ≠ cloud notes invent.
 */

export const THREAD_NOTES_STORAGE_PREFIX = "obscur.vite.thread-notes.v1";

export const getThreadNotesStorageKey = (profileId: string): string => (
  `${THREAD_NOTES_STORAGE_PREFIX}::${profileId.trim() || "default"}`
);

const normalizeScopeId = (scopeId: string): string => scopeId.trim();

type NotesStore = Record<string, string>;

const readStore = (profileId: string): NotesStore => {
  if (typeof window === "undefined" || !window.localStorage) {
    return {};
  }
  try {
    const raw = window.localStorage.getItem(getThreadNotesStorageKey(profileId));
    if (!raw) {
      return {};
    }
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return {};
    }
    const next: NotesStore = {};
    for (const [key, value] of Object.entries(parsed as Record<string, unknown>)) {
      if (typeof value === "string" && normalizeScopeId(key)) {
        next[normalizeScopeId(key)] = value;
      }
    }
    return next;
  } catch {
    return {};
  }
};

const writeStore = (profileId: string, store: NotesStore): void => {
  if (typeof window === "undefined" || !window.localStorage) {
    return;
  }
  try {
    window.localStorage.setItem(
      getThreadNotesStorageKey(profileId),
      JSON.stringify(store),
    );
  } catch {
    // Best-effort local residue only.
  }
};

export const readThreadNote = (profileId: string, scopeId: string): string => {
  const id = normalizeScopeId(scopeId);
  if (!id) {
    return "";
  }
  return readStore(profileId)[id] ?? "";
};

export const writeThreadNote = (
  profileId: string,
  scopeId: string,
  note: string,
): string => {
  const id = normalizeScopeId(scopeId);
  if (!id) {
    return "";
  }
  const store = { ...readStore(profileId) };
  const trimmed = note.trim();
  if (!trimmed) {
    delete store[id];
    writeStore(profileId, store);
    return "";
  }
  store[id] = note;
  writeStore(profileId, store);
  return note;
};

export const clearThreadNote = (profileId: string, scopeId: string): void => {
  writeThreadNote(profileId, scopeId, "");
};

/** R105 — list scopes that have a non-empty local note. */
export const listThreadNoteScopeIds = (profileId: string): ReadonlyArray<string> => (
  Object.entries(readStore(profileId))
    .filter(([, note]) => note.trim().length > 0)
    .map(([scopeId]) => scopeId)
);

/** R105 — clear all local thread notes for a profile. */
export const clearAllThreadNotes = (
  profileId: string,
): ReadonlyArray<string> => {
  writeStore(profileId, {});
  return [];
};
