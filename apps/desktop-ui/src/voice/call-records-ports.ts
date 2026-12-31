/**
 * R24 — remaster call records (read-only).
 * Soft L3 / conference invent not claimed.
 */

export type CallRecordRow = Readonly<{
  callId: string;
  peerPubkey: string;
  initiatedBy: string;
  status: string;
  startedAt: number | null;
  endedAt: number | null;
  durationMs: number | null;
}>;

export type CallRecordsPorts = Readonly<{
  /** Read-only call history from persistence.listCallRecords (K13). */
  listRecords: () => Promise<ReadonlyArray<CallRecordRow>>;
}>;
