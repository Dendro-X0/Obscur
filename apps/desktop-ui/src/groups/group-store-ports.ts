/**
 * K62 — remaster group store ports (workspace list / upsert / messages / tombstones).
 * HostEnginePort only · ≠ Soft L3 invent · ≠ multiparty sync Pass · ≠ peer remote wipe.
 * Covers WORKSPACE_ENGINE_METHODS catalog for U1 Groups face ownership.
 */

export type GroupStoreRow = Readonly<{
  id: string;
  name: string;
  kind: string;
  relayUrl: string;
  joinedAtUnixMs: number;
}>;

export type GroupStoreMessageRow = Readonly<{
  eventId: string;
  groupId: string;
  senderPubkey: string;
  plaintext: string;
  createdAtUnixMs: number;
  receivedAtUnixMs: number;
}>;

export type GroupStoreUpsertParams = Readonly<{
  id: string;
  name: string;
  kind: string;
  relayUrl: string;
  joinedAtUnixMs: number;
}>;

export type GroupStoreInsertMessageParams = Readonly<{
  eventId: string;
  groupId: string;
  senderPubkey: string;
  plaintext: string;
  createdAtUnixMs: number;
  receivedAtUnixMs: number;
}>;

export type GroupStoreInsertTombstoneParams = Readonly<{
  eventId: string;
  deletedAtUnixMs: number;
  deletedBy: string;
}>;

export type GroupStorePorts = Readonly<{
  listGroups: () => Promise<ReadonlyArray<GroupStoreRow>>;
  upsertGroup: (group: GroupStoreUpsertParams) => Promise<void>;
  listGroupMessages: (params: Readonly<{
    groupId: string;
    limit?: number;
    beforeReceivedAt?: number;
  }>) => Promise<ReadonlyArray<GroupStoreMessageRow>>;
  insertGroupMessage: (message: GroupStoreInsertMessageParams) => Promise<void>;
  insertGroupTombstone: (tombstone: GroupStoreInsertTombstoneParams) => Promise<void>;
}>;
