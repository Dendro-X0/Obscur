/**
 * R25 / R50 — remaster message search.
 * Soft L3 / Continuity invent not claimed · native = kernel FTS · lab = substring corpus.
 */

export type MessageSearchHit = Readonly<{
  source: string;
  eventId: string;
  scopeId: string;
  senderPubkey: string;
  plaintext: string;
  createdAt: number;
  rank: number;
}>;

export type MessageSearchPorts = Readonly<{
  /** Search local messages (native FTS / lab substring). */
  search: (query: string, limit?: number) => Promise<ReadonlyArray<MessageSearchHit>>;
}>;
