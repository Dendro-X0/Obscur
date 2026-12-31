/**
 * K63 — remaster DR store ports (list meta / get / upsert / delete).
 * HostEnginePort only · ≠ Soft L3 invent · ≠ Olm invent · listMeta never returns session_blob.
 * Covers privateTrust DR methods (K19) for U1 / engine consumers.
 */

export type DrStoreMetaRow = Readonly<{
  conversationId: string;
  peerPubkey: string;
  updatedAt: number;
  blobLen: number;
}>;

/** Opaque ratchet row — for engine consumers only · never Settings list. */
export type DrStoreSessionRow = Readonly<{
  conversationId: string;
  peerPubkey: string;
  sessionBlob: ReadonlyArray<number>;
  updatedAt: number;
}>;

export type DrStoreUpsertParams = Readonly<{
  conversationId: string;
  peerPubkey: string;
  sessionBlob: ReadonlyArray<number> | Uint8Array;
  updatedAt?: number;
}>;

export type DrStorePorts = Readonly<{
  /** Remaster-safe meta list — never includes session_blob. */
  listMeta: () => Promise<ReadonlyArray<DrStoreMetaRow>>;
  get: (conversationId: string) => Promise<DrStoreSessionRow | null>;
  upsert: (params: DrStoreUpsertParams) => Promise<void>;
  delete: (conversationId: string) => Promise<void>;
}>;
