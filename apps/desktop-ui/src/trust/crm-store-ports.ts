/**
 * K61 — remaster CRM store ports (relationship_edge list / upsert).
 * HostEnginePort only · ≠ Soft L3 invent · ≠ Soft L3 contact Pass · ≠ Continuity invent.
 * CRM membership ≠ dm.listConversations.
 */

export type CrmStoreEdgeRow = Readonly<{
  peerPubkey: string;
  state: string;
  trustTier: string | null;
  updatedAtUnixMs: number;
}>;

export type CrmStorePorts = Readonly<{
  listEdges: () => Promise<ReadonlyArray<CrmStoreEdgeRow>>;
  upsertEdge: (params: Readonly<{
    peerPubkey: string;
    state: string;
    trustTier?: string | null;
  }>) => Promise<void>;
}>;
