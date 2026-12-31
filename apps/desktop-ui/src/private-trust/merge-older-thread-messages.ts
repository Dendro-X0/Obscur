/**
 * K58 — prepend older page onto current thread (dedupe by id).
 * ≠ Soft L3 invent · ≠ delivered invent.
 */

import type { PrivateTrustMessageRow } from "./ports";

export const mergeOlderThreadMessages = (
  current: ReadonlyArray<PrivateTrustMessageRow>,
  older: ReadonlyArray<PrivateTrustMessageRow>,
): ReadonlyArray<PrivateTrustMessageRow> => {
  if (older.length === 0) {
    return current;
  }
  const seen = new Set(current.map((row) => row.id));
  const prepend = older.filter((row) => {
    const id = row.id.trim();
    if (!id || seen.has(id)) {
      return false;
    }
    seen.add(id);
    return true;
  });
  return prepend.length === 0 ? current : [...prepend, ...current];
};
