import type { MessageSearchHit, MessageSearchPorts } from "./message-search-ports";

export type LabMessageSearchDocument = Readonly<{
  source: string;
  eventId: string;
  scopeId: string;
  senderPubkey: string;
  plaintext: string;
  createdAt: number;
}>;

export type CreateLabMessageSearchPortsParams = Readonly<{
  /** Optional seed corpus for L1 / lab soaks. */
  documents?: ReadonlyArray<LabMessageSearchDocument>;
}>;

export type LabMessageSearchPorts = MessageSearchPorts & Readonly<{
  /** R50 — add/replace a searchable document in the lab corpus. */
  indexDocument: (doc: LabMessageSearchDocument) => void;
  clearDocuments: () => void;
}>;

/**
 * R25 / R50 — lab message search (in-memory substring corpus).
 * ≠ invent Soft L3 · ≠ Continuity · ≠ kernel FTS claim.
 */
export const createLabMessageSearchPorts = (
  params: CreateLabMessageSearchPortsParams = {},
): LabMessageSearchPorts => {
  const docs = new Map<string, LabMessageSearchDocument>();
  for (const doc of params.documents ?? []) {
    const eventId = doc.eventId.trim();
    if (eventId) {
      docs.set(eventId, doc);
    }
  }

  const indexDocument = (doc: LabMessageSearchDocument): void => {
    const eventId = doc.eventId.trim();
    if (!eventId) {
      return;
    }
    docs.set(eventId, {
      source: doc.source.trim() || "dm",
      eventId,
      scopeId: doc.scopeId.trim(),
      senderPubkey: doc.senderPubkey.trim(),
      plaintext: doc.plaintext,
      createdAt: doc.createdAt,
    });
  };

  return {
    indexDocument,
    clearDocuments: () => {
      docs.clear();
    },
    search: async (query, limit = 50) => {
      const needle = query.trim().toLowerCase();
      if (!needle) {
        return [];
      }
      const hits: MessageSearchHit[] = [];
      for (const doc of docs.values()) {
        const hay = `${doc.plaintext} ${doc.scopeId} ${doc.senderPubkey}`.toLowerCase();
        if (!hay.includes(needle)) {
          continue;
        }
        hits.push({
          source: doc.source,
          eventId: doc.eventId,
          scopeId: doc.scopeId,
          senderPubkey: doc.senderPubkey,
          plaintext: doc.plaintext,
          createdAt: doc.createdAt,
          rank: hits.length,
        });
        if (hits.length >= limit) {
          break;
        }
      }
      return hits;
    },
  };
};
