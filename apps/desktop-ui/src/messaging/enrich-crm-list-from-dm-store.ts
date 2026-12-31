/**
 * K55 — enrich CRM home list rows with DmStore preview / unread / updatedAt.
 * CRM remains membership authority · ≠ Soft L3 invent · ≠ replace CRM with dm.list.
 */

import type { DmStoreConversationRow } from "./dm-store-ports";
import type { PrivateTrustConversationRow } from "../private-trust/ports";

const normalizeId = (id: string): string => id.trim().toLowerCase();

export const enrichCrmConversationsFromDmStore = (
  crmRows: ReadonlyArray<PrivateTrustConversationRow>,
  dmRows: ReadonlyArray<DmStoreConversationRow>,
): ReadonlyArray<PrivateTrustConversationRow> => {
  if (crmRows.length === 0 || dmRows.length === 0) {
    return crmRows;
  }
  const byId = new Map<string, DmStoreConversationRow>();
  for (const row of dmRows) {
    const id = normalizeId(row.id) || normalizeId(row.peerPubkey);
    if (!id) {
      continue;
    }
    byId.set(id, row);
  }
  return crmRows.map((crm) => {
    const dm = byId.get(normalizeId(crm.id));
    if (!dm) {
      return crm;
    }
    const preview = (dm.lastPlaintextPreview ?? "").trim();
    const updatedAtUnixMs = dm.lastMessageAt ?? crm.updatedAtUnixMs;
    return {
      ...crm,
      ...(preview ? { preview } : {}),
      updatedAtUnixMs: Number.isFinite(updatedAtUnixMs) ? updatedAtUnixMs : crm.updatedAtUnixMs,
      unreadCount: dm.unreadCount,
    };
  });
};
