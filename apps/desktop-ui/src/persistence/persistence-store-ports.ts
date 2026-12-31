/**
 * K64 — remaster persistence store ports (search · vault · call · wipe).
 * HostEnginePort only · ≠ Soft L3 invent · ≠ productionDhtPass · ≠ Continuity invent.
 * Covers PERSISTENCE_ENGINE_METHODS catalog for U1 face ownership.
 */

export type PersistenceStoreSearchHit = Readonly<{
  source: string;
  eventId: string;
  scopeId: string;
  senderPubkey: string;
  plaintext: string;
  createdAt: number;
  rank: number;
}>;

export type PersistenceStoreVaultRow = Readonly<{
  remoteUrl: string;
  fileName: string;
  contentType: string;
  sizeBytes: number;
  savedAtUnixMs: number;
  relativePath: string;
}>;

export type PersistenceStoreVaultUpsertParams = Readonly<{
  remoteUrl: string;
  fileName: string;
  contentType: string;
  sizeBytes: number;
  relativePath: string;
  explicitChatSave?: boolean;
  savedAtUnixMs?: number;
  messageEventId?: string | null;
}>;

export type PersistenceStoreCallRow = Readonly<{
  callId: string;
  peerPubkey: string;
  initiatedBy: string;
  status: string;
  startedAt: number | null;
  endedAt: number | null;
  durationMs: number | null;
}>;

export type PersistenceStoreCallUpsertParams = Readonly<{
  callId: string;
  peerPubkey: string;
  initiatedBy: string;
  status: string;
  startedAt?: number | null;
  endedAt?: number | null;
  durationMs?: number | null;
}>;

export type PersistenceStoreWipeReport = Readonly<{
  profileId: string;
  rowsDeleted: number;
  profileRowDeleted: boolean;
}>;

export type PersistenceStorePorts = Readonly<{
  searchMessages: (params: Readonly<{
    query: string;
    limit?: number;
  }>) => Promise<ReadonlyArray<PersistenceStoreSearchHit>>;
  listVaultMediaIndex: () => Promise<ReadonlyArray<PersistenceStoreVaultRow>>;
  upsertVaultMediaIndex: (
    params: PersistenceStoreVaultUpsertParams,
  ) => Promise<PersistenceStoreVaultRow>;
  deleteVaultMediaIndex: (remoteUrl: string) => Promise<void>;
  deleteAllVaultMediaIndex: () => Promise<void>;
  listCallRecords: () => Promise<ReadonlyArray<PersistenceStoreCallRow>>;
  upsertCallRecord: (params: PersistenceStoreCallUpsertParams) => Promise<void>;
  wipeProfileLocalData: (params?: Readonly<{
    removeProfileRow?: boolean;
  }>) => Promise<PersistenceStoreWipeReport>;
}>;
