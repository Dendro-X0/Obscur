/**
 * K52 — derive unread conversation ids from DmStorePorts list rows.
 * Soft L3 invent / push invent not claimed.
 */

import type { DmStoreConversationRow } from "./dm-store-ports";

const normalizeId = (conversationId: string): string => conversationId.trim().toLowerCase();

export const listUnreadConversationIdsFromDmStore = (
  rows: ReadonlyArray<DmStoreConversationRow>,
): ReadonlyArray<string> => (
  rows
    .filter((row) => row.unreadCount > 0)
    .map((row) => normalizeId(row.id))
    .filter((id) => id.length > 0)
);

/** Merge kernel unread ids with local chrome residue (manual mark-unread). */
export const mergeUnreadConversationIds = (
  kernelIds: ReadonlyArray<string>,
  localIds: ReadonlyArray<string>,
): ReadonlyArray<string> => {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const raw of [...kernelIds, ...localIds]) {
    const id = normalizeId(raw);
    if (!id || seen.has(id)) {
      continue;
    }
    seen.add(id);
    out.push(id);
  }
  return out;
};
