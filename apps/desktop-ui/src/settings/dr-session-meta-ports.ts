/**
 * R29 — remaster DR session meta (read-only).
 * Soft L3 / Olm invent not claimed · never session_blob.
 */

export type DrSessionMetaRow = Readonly<{
  conversationId: string;
  peerPubkey: string;
  updatedAt: number;
  blobLen: number;
}>;

export type DrSessionMetaPorts = Readonly<{
  /** Read-only meta via privateTrust.listDrSessions (K19). */
  listMeta: () => Promise<ReadonlyArray<DrSessionMetaRow>>;
}>;
