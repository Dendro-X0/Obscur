/**
 * F1b / F3a — device-local outgoing message body rewrites.
 * Policy pin: `libobscur::local_residue` (edits prefix · profile scope · body gate).
 * Remaster owns localStorage IO only (L-OS-GLUE-OK) · ≠ edit sync Pass · ≠ Soft L3 invent.
 */

/** Must match `libobscur::local_residue::LOCAL_MESSAGE_EDITS_STORAGE_PREFIX`. */
export const LOCAL_MESSAGE_EDITS_STORAGE_PREFIX = "obscur.vite.local-message-edits.v1";

export type LocalMessageEdit = Readonly<{
  body: string;
  editedAtUnixMs: number;
  conversationId: string;
}>;

export const getLocalMessageEditsStorageKey = (profileId: string): string => (
  `${LOCAL_MESSAGE_EDITS_STORAGE_PREFIX}::${profileId.trim() || "default"}`
);

type EditMap = Record<string, LocalMessageEdit>;

const readStore = (profileId: string): EditMap => {
  if (typeof window === "undefined" || !window.localStorage) {
    return {};
  }
  try {
    const raw = window.localStorage.getItem(getLocalMessageEditsStorageKey(profileId));
    if (!raw) {
      return {};
    }
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return {};
    }
    const out: EditMap = {};
    for (const [key, value] of Object.entries(parsed as Record<string, unknown>)) {
      const messageId = key.trim();
      if (!messageId || !value || typeof value !== "object" || Array.isArray(value)) {
        continue;
      }
      const row = value as Record<string, unknown>;
      const body = typeof row.body === "string" ? row.body : "";
      const editedAtUnixMs = typeof row.editedAtUnixMs === "number" ? row.editedAtUnixMs : 0;
      const conversationId = typeof row.conversationId === "string" ? row.conversationId.trim() : "";
      if (!body.trim() || !conversationId || !Number.isFinite(editedAtUnixMs) || editedAtUnixMs <= 0) {
        continue;
      }
      out[messageId] = { body, editedAtUnixMs, conversationId };
    }
    return out;
  } catch {
    return {};
  }
};

const writeStore = (profileId: string, store: EditMap): void => {
  if (typeof window === "undefined" || !window.localStorage) {
    return;
  }
  try {
    window.localStorage.setItem(
      getLocalMessageEditsStorageKey(profileId),
      JSON.stringify(store),
    );
  } catch {
    // Best-effort local residue only.
  }
};

export const readLocalMessageEdit = (
  profileId: string,
  messageId: string,
): LocalMessageEdit | null => {
  const id = messageId.trim();
  if (!id) {
    return null;
  }
  return readStore(profileId)[id] ?? null;
};

export const writeLocalMessageEdit = (
  profileId: string,
  params: Readonly<{
    messageId: string;
    conversationId: string;
    body: string;
    editedAtUnixMs?: number;
  }>,
): LocalMessageEdit => {
  const messageId = params.messageId.trim();
  const conversationId = params.conversationId.trim();
  const body = params.body;
  if (!messageId || !conversationId || !body.trim()) {
    throw new Error("messageId, conversationId, and non-empty body required");
  }
  const editedAtUnixMs = params.editedAtUnixMs
    && Number.isFinite(params.editedAtUnixMs)
    && params.editedAtUnixMs > 0
    ? params.editedAtUnixMs
    : Date.now();
  const next: LocalMessageEdit = { body, editedAtUnixMs, conversationId };
  const store = readStore(profileId);
  store[messageId] = next;
  writeStore(profileId, store);
  return next;
};

export const clearLocalMessageEdit = (
  profileId: string,
  messageId: string,
): void => {
  const id = messageId.trim();
  if (!id) {
    return;
  }
  const store = readStore(profileId);
  if (!(id in store)) {
    return;
  }
  delete store[id];
  writeStore(profileId, store);
};

export const clearLocalMessageEditsForConversation = (
  profileId: string,
  conversationId: string,
): void => {
  const id = conversationId.trim();
  if (!id) {
    return;
  }
  const store = readStore(profileId);
  let changed = false;
  for (const [messageId, row] of Object.entries(store)) {
    if (row.conversationId === id) {
      delete store[messageId];
      changed = true;
    }
  }
  if (changed) {
    writeStore(profileId, store);
  }
};

export const applyLocalMessageEdits = <T extends Readonly<{
  id: string;
  body: string;
  editedAtUnixMs?: number;
}>>(
  profileId: string,
  rows: ReadonlyArray<T>,
): T[] => {
  const store = readStore(profileId);
  if (Object.keys(store).length === 0) {
    return [...rows];
  }
  return rows.map((row) => {
    const edit = store[row.id.trim()];
    if (!edit) {
      return row;
    }
    return {
      ...row,
      body: edit.body,
      editedAtUnixMs: edit.editedAtUnixMs,
    };
  });
};
