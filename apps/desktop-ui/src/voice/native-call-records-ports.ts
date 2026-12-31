import type { HostEnginePort } from "@obscur/engine-contracts";
import {
  createNativePersistenceStorePorts,
  type PersistenceStorePorts,
} from "../persistence";
import type { CallRecordRow, CallRecordsPorts } from "./call-records-ports";

/**
 * R24 / K64 — native call records via PersistenceStorePorts (K13).
 * Soft L3 Fixed / conference invent not claimed.
 */

export const createNativeCallRecordsPorts = (params: Readonly<{
  host: HostEnginePort;
  profileId: string;
  windowLabel?: string;
  /** K64 — optional injected PersistenceStore (tests / composition). */
  persistenceStore?: Pick<PersistenceStorePorts, "listCallRecords">;
}>): CallRecordsPorts => {
  const store = params.persistenceStore ?? createNativePersistenceStorePorts({
    host: params.host,
    profileId: params.profileId,
    windowLabel: params.windowLabel,
  });

  return {
    listRecords: async () => {
      const rows = await store.listCallRecords();
      return rows.map((row): CallRecordRow => ({
        callId: row.callId,
        peerPubkey: row.peerPubkey,
        initiatedBy: row.initiatedBy,
        status: row.status,
        startedAt: row.startedAt,
        endedAt: row.endedAt,
        durationMs: row.durationMs,
      }));
    },
  };
};
