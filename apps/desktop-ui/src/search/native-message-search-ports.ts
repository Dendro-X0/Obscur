import type { HostEnginePort } from "@obscur/engine-contracts";
import {
  createNativePersistenceStorePorts,
  type PersistenceStorePorts,
} from "../persistence";
import type { MessageSearchHit, MessageSearchPorts } from "./message-search-ports";

/**
 * R25 / K64 — native message search via PersistenceStorePorts (K14).
 * Soft L3 Fixed / Continuity invent not claimed.
 */

export const createNativeMessageSearchPorts = (params: Readonly<{
  host: HostEnginePort;
  profileId: string;
  windowLabel?: string;
  /** K64 — optional injected PersistenceStore (tests / composition). */
  persistenceStore?: Pick<PersistenceStorePorts, "searchMessages">;
}>): MessageSearchPorts => {
  const store = params.persistenceStore ?? createNativePersistenceStorePorts({
    host: params.host,
    profileId: params.profileId,
    windowLabel: params.windowLabel,
  });

  return {
    search: async (query, limit = 50) => {
      const rows = await store.searchMessages({ query, limit });
      return rows.map((row): MessageSearchHit => ({
        source: row.source,
        eventId: row.eventId,
        scopeId: row.scopeId,
        senderPubkey: row.senderPubkey,
        plaintext: row.plaintext,
        createdAt: row.createdAt,
        rank: row.rank,
      }));
    },
  };
};
