/**
 * K63 — DrSessionMetaPorts as thin adapter over DrStorePorts (subtract parallel list invoke).
 * Soft L3 invent / Olm invent / session_blob invent not claimed.
 */

import type { DrStorePorts } from "./dr-store-ports";
import type { DrSessionMetaPorts, DrSessionMetaRow } from "./dr-session-meta-ports";

export const createDrSessionMetaPortsFromDrStore = (
  drStore: Pick<DrStorePorts, "listMeta">,
): DrSessionMetaPorts => ({
  listMeta: async () => {
    const rows = await drStore.listMeta();
    return rows.map((row): DrSessionMetaRow => ({
      conversationId: row.conversationId,
      peerPubkey: row.peerPubkey,
      updatedAt: row.updatedAt,
      blobLen: row.blobLen,
    }));
  },
});
